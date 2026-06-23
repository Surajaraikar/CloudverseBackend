import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ThresholdSettingTenantService } from '@modules/threshold-setting-tenant/threshold-setting-tenant.service'
import { Inject, Injectable, Logger } from '@nestjs/common'
import { Recommendation, ResourceData, ThresholdCategory } from '@prisma/client'
import { GenerationInterface } from '../interfaces/generation.interface'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import _ from 'lodash'
import { BasedRuleService } from '../based-rule/based-rule.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationPriority } from '@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { CloudRecommendationState } from '@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import {
  BASED_RULE_DESCRIPTION,
  BASED_RULE_TITLE,
} from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import UnitConvertUtils from '@utils/unit-convert.utils'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import moment from 'moment'
import { RecommendationUncheckedCreateInput } from '@generated/prisma-nestjs-graphql/recommendation/recommendation-unchecked-create.input'
import { RecommendationCategoryEnum } from '@common/enums/recommendation-types.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import NumberUtils from '../../../utils/number.utils'
import IntegrationUtils from '@utils/integration.utils'
import { ClickHouseModule } from '../../clickhouse/clickhouse.module'

export const DEFAULT_PERIOD = 7
export const DEFAULT_POTENTIAL_SAVING_PERIOD = 30

@Injectable()
export class GenerationBase implements GenerationInterface {
  protected logger = new Logger(this.constructor.name)
  @Inject()
  protected prisma: PrismaService
  @Inject()
  protected thresholdSetting: ThresholdSettingTenantService
  @Inject()
  protected basedRuleService: BasedRuleService
  public orgId: number
  public jobId: number
  public setting: any

  constructor(
    protected type: ThresholdType,
    protected category: ThresholdCategoryEnum,
  ) {}

  async generateMany(
    orgId: number,
    jobId: number,
    resourceData: ResourceData[],
  ): Promise<void> {
    for (let i = 0; i < resourceData.length; i++) {
      const recommendation = await this.generate(orgId, jobId, resourceData[i])
      if (recommendation) {
        this.prisma.recommendation
          .create({
            data: recommendation,
          })
          .then(async (recommendation) => {
            this.saveThreholdResult(recommendation).catch((e) =>
              this.logger.warn(e),
            )
          })
          .catch((e) => this.logger.warn(e))
      }
    }
  }

  async generate(
    orgId: number,
    jobId: number,
    resourceData: ResourceData,
  ): Promise<RecommendationUncheckedCreateInput | undefined> {
    const potentialSaving = await this.getPotentialSaving(orgId, resourceData)
    if (potentialSaving <= 0) {
      return undefined
    }
    if(potentialSaving < 1){
      this.logger.warn("Amount less than $1, ignoring it")
      return undefined
    }

    if (await this.validateBasedRule(resourceData)) {
      if (await this.shouldGenerate(resourceData)) {
        if (await this.checkReplicate(resourceData)) {
          return await this.generateCustomRecommendation(
            orgId,
            jobId,
            resourceData,
          )
        }
      }
    }
    return undefined
  }

  async checkReplicate(resourceData: ResourceData) {
    return true
  }

  async generateCustomRecommendation(
    orgId: number,
    jobId: number,
    resourceData: ResourceData,
  ): Promise<RecommendationUncheckedCreateInput> {
    const resourceDataId = resourceData.id
    const cloudId = resourceData.cloudId
    const originSaving = await this.getPotentialSaving(orgId, resourceData)
    const originCost = await this.getCurrentCost(orgId, resourceData)
    let currentCost = NumberUtils.setPrecision(originCost)
    let potentialSaving = NumberUtils.setPrecision(originSaving)

    if (potentialSaving == 0) {
      potentialSaving = NumberUtils.setPrecision(originSaving, 6)
    }

    if (currentCost == 0) {
      currentCost = NumberUtils.setPrecision(originCost, 6)
    }

    return {
      jobInfoId: jobId,
      resourceDataId: resourceDataId,
      title: await this.getTitle(resourceData, potentialSaving),
      description: await this.getDescription(resourceData),
      provider: await this.getCloudProvider(resourceData),
      priority: RecommendationPriority.MEDIUM,
      recommendationCloudId: cloudId,
      potentialSaving,
      state: this.getState(resourceData),
      action: await this.getAction(resourceData),
      type: RecommendationType.ASSET,
      cloudState: CloudRecommendationState.ACTIVE,
      isCustom: true,
      regionId: resourceData.regionId,
      category: RecommendationCategoryEnum.COST,
      subType: this.getSubType(resourceData),
      currentCost,
    }
  }

  getSubType(resourceData?: ResourceData | any): string {
    return ''
  }

  getState(resourceData: ResourceData): RecommendationState {
    return RecommendationState.ACTIVE
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    return (await this.getCurrentCost(orgId, resourceData))
  }

   async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const startDate = moment().utc().subtract(DEFAULT_PERIOD, 'days').toDate()
    const endDate = moment().utc().toDate()

    const historicalData = await this.prisma.$queryRaw<
      { amountInUsd: number | null }[]
    >`
      SELECT AVG(cd."amountInUsd") AS "amountInUsd"
      FROM cloud_provider_driver.cost_daily cd
      JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
      JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
      WHERE LOWER(cd."cloudId") = LOWER(${resourceData.cloudId})
        AND cd."startDate" >= ${startDate}
        AND cd."endDate" <= ${endDate}
        AND i."isDeleted" = false
        AND i."orgId" = ${orgId}
    `


    // reshape to match Prisma aggregate output
    const prismaLikeResult = {
      _avg: {
        amountInUsd: historicalData[0]?.amountInUsd ?? null,
      },
    }

    this.logger.log({
      describe: '_getCurrentCost',
      cloudId: resourceData.cloudId,
      orgId,
      startDate,
      endDate,
      historicalData,
    })
    return (
      (prismaLikeResult._avg.amountInUsd || 0) * DEFAULT_POTENTIAL_SAVING_PERIOD
    )
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    let title
    switch (this.category) {
      case ThresholdCategoryEnum.COMPUTE: {
        switch (resourceData.resourceState) {
          case ResourceDataState.RUNNING: {
            title = BASED_RULE_TITLE[ThresholdCategoryEnum.COMPUTE].RUNNING
            break
          }
          case ResourceDataState.STOPPED: {
            title = BASED_RULE_TITLE[ThresholdCategoryEnum.COMPUTE].STOPPED
            break
          }
          default: {
            // TODO: Define default case if resourceState is not RUNNING or STOPPED
            title = BASED_RULE_TITLE[ThresholdCategoryEnum.COMPUTE].RUNNING
            break
          }
        }
        break
      }
      default: {
        title = BASED_RULE_TITLE[this.category].RUNNING
      }
    }
    const txt = StringUtils.replaceString(title, {
      '{{cost}}':
        potentialSaving === 0 ? 'cost' : `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
      '{{action}}': await this.getActionTitle(resourceData),
    })

    return txt
  }

  async getActionTitle(resourceData: ResourceData): Promise<string> {
    const action = await this.getAction(resourceData)
    switch (action) {
      case RECOMMENDATION_ACTION_ENUM.STOP:
        return 'stopping'
      case RECOMMENDATION_ACTION_ENUM.DELETE:
      case RECOMMENDATION_ACTION_ENUM.DYNAMO_DB_DELETE:
        return 'deleting'
      case RECOMMENDATION_ACTION_ENUM.VOLUME_DELETE:
      case RECOMMENDATION_ACTION_ENUM.SNAPSHOT_DELETE:
        return 'snapshoting and deleting'
      case RECOMMENDATION_ACTION_ENUM.RDS_DELETE:
        return 'terminating'
      default:
        return ''
    }
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return ''
  }

  async getDescription(resourceData: ResourceData): Promise<string> {
    if (this.category == ThresholdCategoryEnum.COMPUTE) {
      const action = await this.getAction(resourceData)
      if (action == RECOMMENDATION_ACTION_ENUM.DELETE) {
        return BASED_RULE_DESCRIPTION[
          `${this.category}_${RECOMMENDATION_ACTION_ENUM.DELETE}`
        ]
      }
    }

    if (this.category === ThresholdCategoryEnum.PURCHASE_PLANNING_RI) {
          const action = await this.getAction(resourceData)
    }
    if(this.category === ThresholdCategoryEnum.PURCHASE_PLANNING_RDS){
        const action = await this.getAction(resourceData)
    }

    const setting = await this.getSetting()
    const rules = await this.getRules(setting[this.category], resourceData)
    const ruleTxt = []
    if (rules?.length) {
      for (let i = 0; i < rules.length; i++) {
        const rule = rules[i]
        const num = rules.length == 1 ? '' : `${i + 1}. `
        const ruleDescription = `${num}${await this.getRuleDescription(
          rule,
          resourceData,
        )} <br/>`
        ruleTxt.push(ruleDescription)
      }
    }
    return ruleTxt.join('')
  }

  async getRuleDescription(
    rule: ThresholdSettingTenantEntity,
    resourceData: ResourceData,
  ): Promise<string> {
    const type = rule.thresholdResource.type
    const period = await this.getPeriod(
      rule.thresholdCategory as ThresholdCategory,
    )

    const description =
      this.getTextDescription(resourceData) || BASED_RULE_DESCRIPTION[type]
    if (description) {
      const txt = StringUtils.replaceString(description, {
        '{{period}}': period,
        '{{value}}': rule.value,
        '{{unit}}': UnitConvertUtils.transformUnitDisplay(rule.unit),
      })
      return txt
    }

    return ''
  }

  getTextDescription(resourceData: ResourceData) {
    return undefined
  }

  async getCloudProvider(
    resourceData: ResourceData | any,
  ): Promise<CloudProvider> {
    return resourceData?.jobInfo?.integration?.provider
  }

  async shouldGenerate(resourceData: ResourceData): Promise<boolean> {
    const prevRecommendation = await this.prisma.thresholdResult.findFirst({
      where: {
        resourceDataId: resourceData.id,
        thresholdCategory: {
          type: this.category,
        },
        recommendation: {
          isCustom: true,
          isDeleted: false,
        },
      },
      orderBy: {
        datetime: 'asc',
      },
      include: {
        recommendation: true,
        thresholdCategory: true,
      },
    })

    if (prevRecommendation) {
      const state = prevRecommendation.recommendation.state
      switch (state) {
        case RecommendationState.DISMISSED:
        case RecommendationState.DEPRECATED:
        case RecommendationState.ERROR_PRONE:
          // Do nothing
          return false
        case RecommendationState.IMPLEMENTED:
        case RecommendationState.ACTIVE: {
          const category: ThresholdCategory =
            prevRecommendation.thresholdCategory
          const today = moment().utc()
          const previousDate = moment.utc(prevRecommendation.datetime)
          const diffDays = today.diff(previousDate, 'days')
          const period = await this.getPeriod(category)
          if (diffDays >= period) {
            if (state == RecommendationState.ACTIVE) {
              // delete old recommendation
              this.prisma.recommendation
                .update({
                  where: {
                    id: prevRecommendation.recommendation.id,
                  },
                  data: {
                    isDeleted: true,
                  },
                })
                .catch((e) => this.logger.warn(e))
            }
            return true
          } else {
            if (state == RecommendationState.ACTIVE) {
              // same previous custom recommendation
              this.saveThreholdResult(prevRecommendation.recommendation).catch(
                (e) => this.logger.warn(e),
              )
            }
            return false
          }
        }

        default:
          break
      }
    } else {
      return true
    }
  }

  async saveThreholdResult(recommendation: Recommendation) {
    const category = await this.prisma.thresholdCategory.findFirst({
      where: {
        type: this.category,
      },
    })
    const period = await this.getPeriod(category)

    const thresholdResult = {
      recommendationId: recommendation.id,
      resourceDataId: recommendation.resourceDataId,
      thresholdCategoryId: category.id,
      datetime: moment().utc().startOf('day').toISOString(),
      startTime: moment().utc().subtract(period, 'days').toISOString(),
      endTime: moment().utc().toISOString(),
    }
    this.prisma.thresholdResult
      .createMany({
        data: [thresholdResult],
        skipDuplicates: true,
      })
      .catch((e) => this.logger.warn(e))
  }

  async getPeriod(category: ThresholdCategory) {
    return category.period
  }

  setOrgId(orgId: number) {
    this.orgId = orgId
  }

  async getSetting() {
    const { setting } = await this.thresholdSetting.getSettingByOrgId(
      this.orgId,
      this.type,
    )
    const mappedSetting = {}
    if (setting.length) {
      setting.forEach((item: ThresholdSettingTenantEntity) => {
        const category = item.thresholdCategory.type
        if (!mappedSetting[category]) {
          mappedSetting[category] = []
        }
        mappedSetting[category].push(item)
      })
    }

    return mappedSetting
  }

  async validateBasedRule(resourceData: ResourceData): Promise<boolean> {
    const setting = await this.getSetting()
    if (!_.isEmpty(setting)) {
      if (setting[this.category]?.length) {
        const rules = await this.getRules(setting[this.category])
        for (const rule of rules) {
          const serviceRule = this.basedRuleService.getService(
            resourceData,
            rule,
          )
          if (serviceRule) {
            const validRule = await serviceRule.validate(resourceData, rule)
            if (!validRule) {
              return false
            }
          }
        }

        return true
      }
    }

    return false
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    return _.sortBy(setting, [(rule) => rule?.thresholdResource?.position])
  }
}
