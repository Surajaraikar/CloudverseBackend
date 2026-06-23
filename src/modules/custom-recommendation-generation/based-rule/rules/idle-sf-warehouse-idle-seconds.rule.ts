import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'

export const DEFAULT_IDLE_THRESHOLD_SECONDS = 600 // 10 minutes

@Injectable()
export class IdleSnowflakeWarehouseIdleSecondsRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_SF_WAREHOUSE_IDLE_SECONDS)
  }

  async validate(
    resourceData: ResourceData | any,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const period = await this.getPeriod(resourceData, rule)

    const observations = await this.getObservations(resourceData, period)
    
    this.logger.log({
      describe: 'IdleSFWH:observations',
      resourceDataId: resourceData.id,
      period,
      observations,
    })

    if (!observations.length) return false

    const sumVal = observations.reduce(
      (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
      0,
    )

    if (rule.value === DEFAULT_IDLE_THRESHOLD_SECONDS) {
      rule.value = DEFAULT_IDLE_THRESHOLD_SECONDS
    }

    const avgVal = sumVal / observations.length

    this.logger.log({
      describe: 'IdleSFWH:validate',
      resourceDataId: resourceData.id,
      avgIdleSecondsPerDay: avgVal,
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

    if (avgVal >= rule.value) {
      return true
    }

    return false
  }
}