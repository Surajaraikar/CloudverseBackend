import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { ResourceData } from '@prisma/client'

export const DEFAULT_SMALLEST_THRESHOLD_VALUE = 5

@Injectable()
export class UnderutilizedSynapseAnalyticsDwuUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS_DWU_UTILIZATION)
  }

  async validate(resourceData: ResourceData | any, rule: ThresholdSettingTenantEntity): Promise<boolean> {
    this.logger.log(`🚀 Underutilized DWU Rule validate called for: ${resourceData.cloudId}`)
    const period = await this.getPeriod(resourceData, rule)
    const observations = await this.getObservations(resourceData, period)
    
    if (observations.length >= period) {
      const sumVal = observations.reduce(
        (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
        0,
      )

      const dwuLevel = (resourceData.variant as any)?.sku?.name || 
                       (resourceData.variant as any)?.ServiceObjective || 
                       (resourceData.variant as any)?.DWU

      const dwuThresholds = {
        'DW100c': 90, 'DW200c': 85, 'DW300c': 80, 'DW500c': 75,
        'DW1000c': 70, 'DW2000c': 65, 'DW3000c': 60, 'DW5000c': 55,
        'DW10000c': 50, 'DW30000c': 45
      }

      if (!dwuLevel || !dwuThresholds[dwuLevel]) {
        this.logger.log(`❌ Underutilized DWU Rule - No DWU threshold found for: "${dwuLevel}"`)
        return false
      }

      rule.value = rule.value !== DEFAULT_SMALLEST_THRESHOLD_VALUE
        ? rule.value : dwuThresholds[dwuLevel]

      const avgVal = sumVal / observations.length
      
      if (avgVal <= rule.value && avgVal >= rule.rangeMin && avgVal <= rule.rangeMax) {
        this.logger.log(`✅ UNDERUTILIZED DWU RULE PASSED: All conditions met`)
        return true
      } else {
        this.logger.log(`❌ UNDERUTILIZED DWU RULE FAILED: One or more conditions failed`)
        return false
      }
    } else {
      this.logger.log(`❌ Underutilized DWU Rule - Not enough observations: ${observations.length} < ${period}`)
      return false
    }
  }
}
