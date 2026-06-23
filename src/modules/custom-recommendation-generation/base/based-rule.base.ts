import { GENERATE_CUSTOM_RECOMMENDATION_PERIOD } from '@common/constants/threshold.constant'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { Inject, Injectable, Logger } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import { BasedRuleAbstract } from '../abstract/based-rule.abstract'
import { BasedRuleInterface } from '../interfaces/based-rule.interface'
import moment from 'moment'
import { Unit } from '@common/enums/metric-unit.enum'
import { TDigitalUnit } from '@utils/unit-convert.utils'
import { ThresholdSettingTenantService } from '@modules/threshold-setting-tenant/threshold-setting-tenant.service'
import { ThresholdType } from '@common/enums/threshold-type.enum'

@Injectable()
export class BasedRuleBase
  extends BasedRuleAbstract
  implements BasedRuleInterface
{
  protected readonly logger = new Logger(BasedRuleBase.name)
  @Inject()
  protected prisma: PrismaService
  @Inject()
  protected thresholdSetting: ThresholdSettingTenantService

  constructor(protected thresholdResource: ThresholdResourceEnum) {
    super()
  }

  async validate(
    resourceData: ResourceData | any,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const period = await this.getPeriod(resourceData, rule)

    const observations = await this.getObservations(resourceData, period)
    this.logger.log(
      `${this.thresholdResource} ${resourceData.cloudId} - observation length`,
      observations.length,
    )
    if (observations.length >= period) {
      const sumVal = observations.reduce(
        (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
        0,
      )

      const avgVal = sumVal / observations.length
      this.logger.log(
        `${this.thresholdResource} ${resourceData.cloudId} - avgVal`,
        avgVal,
      )
      if (
        avgVal <= rule.value &&
        avgVal >= rule.rangeMin &&
        avgVal <= rule.rangeMax
      ) {
        return true
      }
    }

    return false
  }

  async getObservations(
    resourceData: ResourceData,
    lookbackDays: number,
  ): Promise<any[]> {
    const endDate = moment().utc().startOf('day').toISOString()
    const startDate = moment()
      .utc()
      .startOf('day')
      .subtract(lookbackDays, 'days')
      .toISOString()

    // First, count the number of records in the lookback period
    const recordCount = await this.prisma.thresholdObservation.count({
      where: {
        thresholdResource: {
          type: this.thresholdResource,
        },
        resourceDataId: resourceData.id,
        datetime: {
          gte: startDate,
          lte: endDate,
        },
      },
    })

    // Check if at least 50% of the expected records exist
    const minimumRequiredRecords = Math.ceil(lookbackDays * 0.5)
    if (recordCount < minimumRequiredRecords) {
      return []
    }

    this.logger.log(
      `Fetching observations for ${this.thresholdResource} with ${recordCount} > ${minimumRequiredRecords} records in the lookback period ${startDate} - ${endDate}`,
    )

    // If there are enough records, fetch the lookback days
    return await this.prisma.thresholdObservation.findMany({
      where: {
        thresholdResource: {
          type: this.thresholdResource,
        },
        resourceDataId: resourceData.id,
        datetime: {
          lte: endDate,
        },
      },
      orderBy: {
        datetime: 'desc',
      },
      take: lookbackDays,
    })
  }

  async getPeriod(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<number> {
    return (
      rule?.thresholdCategory?.period || GENERATE_CUSTOM_RECOMMENDATION_PERIOD
    )
  }

  async getSetting(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ) {
    const { orgId, type } = rule
    const { setting } = await this.thresholdSetting.getSettingByOrgId(
      orgId,
      type as ThresholdType,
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

  convertUnit(val: number, fromUnit: string, toUnit: string): number {
    return val
  }

  convertUntilStandard(unit: string): TDigitalUnit | undefined {
    switch (unit) {
      case Unit.byte:
      case Unit.byteSecond:
        return 'B'
      case Unit.kb:
      case Unit.kbSecond:
        return 'KB'
      case Unit.mb:
      case Unit.mbSecond:
        return 'MB'
      case Unit.gb:
      case Unit.gbSecond:
        return 'GB'
      default:
        return undefined
    }
  }

  async getCloudProvider(
    resourceData: ResourceData | any,
    rule: ThresholdSettingTenantEntity,
  ): Promise<CloudProvider> {
    return resourceData?.jobInfo?.integration?.provider
  }
}
