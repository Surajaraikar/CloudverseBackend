import _ from 'lodash'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { StringUtils } from '@utils'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'

const HOUR_IN_1MONTH = 24 * 30
@Injectable()
export class PurchasePlanningReservedInstance extends GenerationBase {
  constructor() {
    super(
      ThresholdType.PurchasePlanning,
      ThresholdCategoryEnum.PURCHASE_PLANNING_RI,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    let instanceType: string | undefined
    let operatingSystem: string | undefined
    let tenancy: string | undefined

    const provider = (resourceData as any)?.jobInfo?.integration?.provider

    if (provider === 'AWS') {
      instanceType = (variant as any)?.InstanceType
      operatingSystem = (variant as any)?.PlatformDetails
      tenancy = (variant as any)?.Placement?.Tenancy
    } else if (provider === 'AZURE') {
      instanceType = (variant as any)?.hardwareProfile?.vmSize
      operatingSystem = (variant as any)?.storageProfile?.osDisk?.osType
      tenancy = 'default' // Azure doesn't have explicit tenancy
    } else {
      return 0
    }

    if (instanceType) {
      const currentCost = await this.getCurrentCost(orgId, resourceData)

      const whereClause: any = {
        provider: { in: [CloudProvider.AWS, CloudProvider.AZURE] },
        name: instanceType,
        year: 3,
        ...(regionId && { regionId }),
      }

      if (provider === CloudProvider.AZURE) {
        whereClause.platform = operatingSystem
      }

      let savingPlan: any = null

      if (provider === CloudProvider.AWS) {
        const onDemand = await this.prisma.instanceTypeMapping.findFirst({
          where: {
            provider: { in: [CloudProvider.AWS, CloudProvider.AZURE] },
            name: instanceType,
            regionId: regionId || undefined,
            operatingSystem: operatingSystem || undefined,
            tenancy: tenancy || undefined,
          },
        })

        if (onDemand) {
          const reservedTerms = Object.values(
            (onDemand.variant as any)?.terms?.Reserved || {},
          ) as any[]

          const reserved3yrAllUpfront = reservedTerms.find(
            (t: any) =>
              t.termAttributes?.LeaseContractLength === '3yr' &&
              t.termAttributes?.PurchaseOption === 'All Upfront',
          )

          if (reserved3yrAllUpfront) {
            // upfront cost spread over 3 years
            const upfront = Object.values(
              (reserved3yrAllUpfront as any).priceDimensions || {},
            ).find((pd: any) => pd.unit === 'Quantity') as any

            const upfrontCost = upfront
              ? parseFloat(upfront.pricePerUnit?.USD) / (3 * 365 * 24)
              : 0

            savingPlan = { hourlyCost: upfrontCost }
          }
        }
      } else {
        savingPlan = await this.prisma.reservedInstanceTypeMapping.findFirst({
          where: whereClause,
          orderBy: { hourlyCost: 'asc' },
        })

        if (!savingPlan) {
          savingPlan = await this.prisma.reservedInstanceTypeMapping.findFirst({
            where: {
              provider: { in: [CloudProvider.AWS, CloudProvider.AZURE] },
              name: instanceType,
              year: 3,
            },
            orderBy: { hourlyCost: 'asc' },
          })
        }
      }

      if (savingPlan) {
        const onDemand3y = currentCost
        const savingPlan3y = savingPlan.hourlyCost * HOUR_IN_1MONTH
        this.logger.log({
          describe: '_getPotentialSaving_RI',
          cloudId: resourceData.cloudId,
          regionId,
          instanceType,
          onDemand3y,
          savingPlan3y,
          saving: onDemand3y - savingPlan3y,
        })
        return onDemand3y - savingPlan3y
      }
    }

    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    let instanceType: string | undefined
    let operatingSystem: string | undefined
    let tenancy: string | undefined

    const provider = (resourceData as any)?.jobInfo?.integration?.provider

    if (provider === 'AWS') {
      instanceType = (variant as any)?.InstanceType
      operatingSystem = (variant as any)?.PlatformDetails
      tenancy = (variant as any)?.Placement?.Tenancy
    } else if (provider === 'AZURE') {
      instanceType = (variant as any)?.hardwareProfile?.vmSize
      operatingSystem = (variant as any)?.storageProfile?.osDisk?.osType
      tenancy = 'default'
    } else {
      return 0
    }

    if (instanceType) {
      let onDemand = await this.prisma.instanceTypeMapping.findFirst({
        where: {
          provider: { in: [CloudProvider.AWS, CloudProvider.AZURE] },
          name: instanceType,
          regionId: regionId || undefined,
          operatingSystem: operatingSystem || undefined,
          tenancy: tenancy || undefined,
        },
      })

      if (!onDemand) {
        onDemand = await this.prisma.instanceTypeMapping.findFirst({
          where: {
            provider: { in: [CloudProvider.AWS, CloudProvider.AZURE] },
            name: instanceType,
          },
        })
      }

      if (onDemand) {
        return onDemand.hourlyCost * HOUR_IN_1MONTH
      }
    }
    return 0
  }


  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.PURCHASE_PLANNING_RI
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.PURCHASE_PLANNING_RI) {
      const setting = await this.getSetting()
      const RISetting = setting[ThresholdCategoryEnum.PURCHASE_PLANNING_RI]
      if (RISetting.length) {
        const age = RISetting.find(
          (item) => item.thresholdResource.type == ThresholdResourceEnum.RI_AGE,
        )
        if (age) {
          return age.value
        }
      }
    }
    return category.period
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    try {
      // Only include CPU and Network rules for RI recommendations
      const rules = setting.filter(
        (item) =>
          item.thresholdResource.status &&
          item.thresholdResource.type !== ThresholdResourceEnum.RI_AGE &&
          (item.thresholdResource.type === ThresholdResourceEnum.RI_COMPUTE_CPU_UTILIZATION)
      )
      return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
    } catch (error) {
      console.error('Error filtering RI rules:', error)
      return []
    }
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const title = BASED_RULE_TITLE[this.category].RUNNING
    const txt = StringUtils.replaceString(title, {
      '{{cost}}': potentialSaving === 0 ? 'cost' : `$${potentialSaving}`,
      '{{cloudId}}': resourceData.cloudId,
    })

    return txt
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.PURCHASE_PLANNING_RI
  }
}
