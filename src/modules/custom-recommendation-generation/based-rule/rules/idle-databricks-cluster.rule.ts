import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'

export const DEFAULT_IDLE_DATABRICKS_THRESHOLD_MINUTES = 30 // example: 30 minutes

@Injectable()
export class IdleDatabricksClusterIdleMinutesRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_DATABRICKS_CLUSTER_IDLE_MINUTES)
  }

  async validate(
    resourceData: ResourceData | any,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const period = await this.getPeriod(resourceData, rule)

    const observations = await this.getObservations(resourceData, period)

    this.logger.log({
      describe: 'IdleDBX:observations',
      resourceDataId: resourceData.id,
      period,
      observations,
    })

    if (!observations.length) return false

    const sumVal = observations.reduce(
      (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
      0,
    )

    if (rule.value === DEFAULT_IDLE_DATABRICKS_THRESHOLD_MINUTES) {
      rule.value = DEFAULT_IDLE_DATABRICKS_THRESHOLD_MINUTES
    }

    const avgVal = sumVal / observations.length

    this.logger.log({
      describe: 'IdleDBX:validate',
      resourceDataId: resourceData.id,
      avgIdleMinutesPerDay: avgVal,
      thresholdValue: rule.value,
      unit: rule.unit,
    })

    this.logger.log(
      `${this.thresholdResource} ${resourceData.cloudId} - avgVal`,
      {
        avgVal,
        ruleValue: rule.value,
      },
    )

    return avgVal >= rule.value
  }
}