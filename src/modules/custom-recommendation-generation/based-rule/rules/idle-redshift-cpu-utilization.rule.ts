import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { ResourceData } from '@prisma/client'

export const IDLE_REDSHIFT_CONFIGURATION_MAPPING = {
  CPU_UTILIZATION: {
    'ra3.16xlarge': 15,
    'ra3.4xlarge': 20,
    'ra3.xlplus': 25,
    'dc1.8xlarge': 10,
    'dc2.8xlarge': 10,  
    'ds1.8xlarge': 15,
    'ds2.8xlarge': 12,
  },
  PERCENTAGE_DISK_SPACE_USED: {
    'ra3.16xlarge': 80,
    'ra3.4xlarge': 60,
    'ra3.xlplus': 40,
    'dc1.8xlarge': 30,
    'dc2.8xlarge': 30, 
    'ds1.8xlarge': 40,
    'ds2.8xlarge': 40,
  },
  IO_THROUGHPUT_UTILIZATION: {
    'ra3.16xlarge': 15,
    'ra3.4xlarge': 20,
    'ra3.xlplus': 25,
    'dc1.8xlarge': 5,
    'dc2.8xlarge': 5,   
    'ds1.8xlarge': 8,
    'ds2.8xlarge': 7,
  },
}

export const DEFAULT_SMALLEST_THRESHOLD_VALUE = 5

@Injectable()
export class IdleRedShiftCpuUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_REDSHIFT_CPU_UTILIZATION)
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
        !IDLE_REDSHIFT_CONFIGURATION_MAPPING.CPU_UTILIZATION[nodeType]
      )
        return false

      rule.value =
        rule.value !== DEFAULT_SMALLEST_THRESHOLD_VALUE
          ? rule.value
          : IDLE_REDSHIFT_CONFIGURATION_MAPPING.CPU_UTILIZATION[nodeType]

      const avgVal = sumVal / observations.length
      this.logger.log(
        `${this.thresholdResource} ${resourceData.cloudId} - avgVal: ${avgVal}, threshold: ${rule.value}`,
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