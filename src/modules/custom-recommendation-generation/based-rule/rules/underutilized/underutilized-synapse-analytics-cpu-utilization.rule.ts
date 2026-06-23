import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { ResourceData } from '@prisma/client'

export const UNDERUTILIZED_SYNAPSE_ANALYTICS_CONFIGURATION_MAPPING = {
  CPU_UTILIZATION: {
    'DW100c': 50,
    'DW200c': 45,
    'DW300c': 40,
    'DW500c': 35,
    'DW1000c': 30,
    'DW2000c': 25,
    'DW3000c': 20,
    'DW5000c': 15,
    'DW10000c': 10,
    'DW30000c': 8,
  },
}

export const DEFAULT_SMALLEST_THRESHOLD_VALUE = 5

@Injectable()
export class UnderutilizedSynapseAnalyticsCpuUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS_CPU_UTILIZATION)
  }

  async validate(resourceData: ResourceData | any, rule: ThresholdSettingTenantEntity): Promise<boolean> {
    this.logger.log(`🚀 Underutilized CPU Rule validate called for: ${resourceData.cloudId}`)
    const period = await this.getPeriod(resourceData, rule)
    this.logger.log(`📅 Underutilized CPU Period required: ${period}`)
    const observations = await this.getObservations(resourceData, period)
    this.logger.log(`📊 Underutilized CPU Observations found: ${observations.length}`)
    
    if (observations.length >= period) {
      const sumVal = observations.reduce(
        (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
        0,
      )

      const dwuLevel = (resourceData.variant as any)?.sku?.name || 
                       (resourceData.variant as any)?.ServiceObjective || 
                       (resourceData.variant as any)?.DWU
                       
      this.logger.log(`🎯 Underutilized CPU Rule - DWU Level detected: "${dwuLevel}"`)
      
      if (!dwuLevel || !UNDERUTILIZED_SYNAPSE_ANALYTICS_CONFIGURATION_MAPPING.CPU_UTILIZATION[dwuLevel]) {
        this.logger.log(`❌ Underutilized CPU Rule - No DWU configuration found for: "${dwuLevel}"`)
        return false
      }

      rule.value = rule.value !== DEFAULT_SMALLEST_THRESHOLD_VALUE
        ? rule.value
        : UNDERUTILIZED_SYNAPSE_ANALYTICS_CONFIGURATION_MAPPING.CPU_UTILIZATION[dwuLevel]

      const avgVal = sumVal / observations.length
      this.logger.log(`📈 Underutilized CPU Rule - avgVal: ${avgVal}, threshold: ${rule.value}`)
      
      if (avgVal <= rule.value && avgVal >= rule.rangeMin && avgVal <= rule.rangeMax) {
        this.logger.log(`✅ UNDERUTILIZED CPU RULE PASSED: All conditions met`)
        return true
      } else {
        this.logger.log(`❌ UNDERUTILIZED CPU RULE FAILED: One or more conditions failed`)
        return false
      }
    } else {
      this.logger.log(`❌ Underutilized CPU Rule - Not enough observations: ${observations.length} < ${period}`)
      return false
    }
  }
}