import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'

export const DEFAULT_DATABRICKS_SMALLEST_UTIL_THRESHOLD = 5

@Injectable()
export class UnderutilizedDatabricksClusterUtilRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.UNDERUTILIZED_DATABRICKS_CLUSTER_UTIL)
  }

  async validate(
    resourceData: ResourceData | any,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const period = await this.getPeriod(resourceData, rule)

    const observations = await this.getObservations(resourceData, period)

    this.logger.log({
      describe: 'UnderutilizedDBX:observations',
      resourceDataId: resourceData.id,
      period,
      observations,
    })

    if (!observations.length) return false

    const sumVal = observations.reduce(
      (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
      0,
    )

    if (rule.value === DEFAULT_DATABRICKS_SMALLEST_UTIL_THRESHOLD) {
      rule.value = 50
    }

    if (rule.rangeMin == null) rule.rangeMin = 0
    if (!rule.rangeMax) rule.rangeMax = 100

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

    if (avgVal <= rule.value && avgVal >= rule.rangeMin) {
      return true
    }

    return false
  }
}