import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'

export const DEFAULT_SMALLEST_THRESHOLD_VALUE = 5

@Injectable()
export class UnderutilizedCloudFunctionMemoryUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.UNDERUTILIZED_CLOUD_FUNCTION_MEMORY_UTILIZATION)
  }

  async validate(
    resourceData: ResourceData | any,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const period = await this.getPeriod(resourceData, rule)

    const observations = await this.getObservations(resourceData, period)

    if (observations.length >= period) {
      const sumVal = observations.reduce(
        (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
        0,
      )

      const v: any =
        typeof resourceData.variant === 'string'
          ? JSON.parse(resourceData.variant)
          : resourceData.variant

      const provisionedMemory = Number(
        v?.memoryMb ??
          v?.memory_mb ?? // common
          v?.MemorySize ?? // AWS Lambda
          v?.availableMemoryMb ?? // GCP CF
          v?.memoryInMb ?? // Azure
          128,
      )

      if (!provisionedMemory) return false

      if (rule.value === DEFAULT_SMALLEST_THRESHOLD_VALUE) {
        rule.value = 40
      }

      const avgVal = sumVal / observations.length

      this.logger.log(
        `${this.thresholdResource} ${resourceData.cloudId} - avgVal`,
        {
          avgVal,
          ruleValue: rule.value,
          rangeMin: rule.rangeMin,
          rangeMax: rule.rangeMax,
        },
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
}