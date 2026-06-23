import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { ResourceData } from '@prisma/client'

// https://cloudverse.atlassian.net/wiki/spaces/CLOUDVERSE/pages/450658320/Database
export const REDSHIFT_CONFIGURATION_MAPPING = {
  CPU_UTILIZATION: {
    'ra3.16xlarge': 20, // 48 / 12 vcpu
    'ra3.4xlarge': 25, // 12 / 4 vcpu
    'ra3.xlplus': 30, // 4 / 2 vcpu
    'dc1.8xlarge': 5, // 32 / 2 vcpu
    'dc2.8xlarge': 5, // 32 / 42vcpu
    'ds1.8xlarge': 10, // 16 / 2 vcpu
    'ds2.8xlarge': 8, // 36 / 4 vcpu
  },
  PERCENTAGE_DISK_SPACE_USED: {
    'ra3.16xlarge': 100, // equals
    'ra3.4xlarge': 50, // half
    'ra3.xlplus': 25, // four times bigger
    'dc1.8xlarge': 6, // 16 times bigger
    'dc2.8xlarge': 6, // 16 times bigger
    'ds1.8xlarge': 12.5, // 8 times bigger
    'ds2.8xlarge': 12.5, // 8 times bigger,
  },
  IO_THROUGHPUT_UTILIZATION: {
    'ra3.16xlarge': 20,
    'ra3.4xlarge': 25,
    'ra3.xlplus': 100,
    'dc1.8xlarge': 5,
    'dc2.8xlarge': 6,
    'ds1.8xlarge': 10,
    'ds2.8xlarge': 9,
  },
}
export const DEFAULT_SMALLEST_THRESHOLD_VALUE = 5

@Injectable()
export class UnderutilizedRedShiftCpuUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_CPU_UTILIZATION)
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

      const nodeType = (resourceData.variant as any)?.NodeType
      if (
        !nodeType ||
        !REDSHIFT_CONFIGURATION_MAPPING.CPU_UTILIZATION[nodeType]
      )
        return false

      rule.value =
        rule.value !== DEFAULT_SMALLEST_THRESHOLD_VALUE
          ? rule.value
          : REDSHIFT_CONFIGURATION_MAPPING.CPU_UTILIZATION[nodeType]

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
}
