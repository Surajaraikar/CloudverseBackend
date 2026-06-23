import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { ResourceData } from '@prisma/client'
import {
  REDSHIFT_CONFIGURATION_MAPPING,
  DEFAULT_SMALLEST_THRESHOLD_VALUE,
} from './underutilized-redshift-cpu-utilization.rule'

@Injectable()
export class UnderutilizedRedShiftPercentageDiskSpaceUsedRule extends BasedRuleBase {
  constructor() {
    super(
      ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_PERCENTAGE_DISK_SPACE_USED,
    )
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
        !REDSHIFT_CONFIGURATION_MAPPING.PERCENTAGE_DISK_SPACE_USED[nodeType]
      )
        return false

      rule.value =
        rule.value !== DEFAULT_SMALLEST_THRESHOLD_VALUE
          ? rule.value
          : REDSHIFT_CONFIGURATION_MAPPING.PERCENTAGE_DISK_SPACE_USED[nodeType]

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
