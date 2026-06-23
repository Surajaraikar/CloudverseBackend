import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { ResourceData } from '@prisma/client'

export const IDLE_SYNAPSE_ANALYTICS_CONFIGURATION_MAPPING = {
  CPU_UTILIZATION: {
    'DW100c': 25,
    'DW200c': 20,
    'DW300c': 15,
    'DW500c': 10,
    'DW1000c': 8,
    'DW2000c': 7,
    'DW3000c': 5,
    'DW5000c': 5,
    'DW10000c': 4,
    'DW30000c': 3,
  },
}

export const DEFAULT_SMALLEST_THRESHOLD_VALUE = 5

@Injectable()
export class IdleSynapseAnalyticsCpuUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_SYNAPSE_ANALYTICS_CPU_UTILIZATION)
  }

  async validate(resourceData: ResourceData | any, rule: ThresholdSettingTenantEntity): Promise<boolean> {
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
                             
      if (!dwuLevel || !IDLE_SYNAPSE_ANALYTICS_CONFIGURATION_MAPPING.CPU_UTILIZATION[dwuLevel]) {
        this.logger.log(`❌ CPU Rule - No DWU configuration found for: "${dwuLevel}"`)
        this.logger.log(`❌ Available DWU levels: ${Object.keys(IDLE_SYNAPSE_ANALYTICS_CONFIGURATION_MAPPING.CPU_UTILIZATION)}`)
        return false
      }
      
      rule.value = rule.value !== DEFAULT_SMALLEST_THRESHOLD_VALUE
        ? rule.value
        : IDLE_SYNAPSE_ANALYTICS_CONFIGURATION_MAPPING.CPU_UTILIZATION[dwuLevel]
        
      const avgVal = sumVal / observations.length
      
      const thresholdTest = avgVal <= rule.value
      const rangeMinTest = avgVal >= rule.rangeMin  
      const rangeMaxTest = avgVal <= rule.rangeMax
            
      if (thresholdTest && rangeMinTest && rangeMaxTest) {
        this.logger.log(`✅ CPU RULE PASSED: All conditions met`)
        return true
      } else {
        this.logger.log(`❌ CPU RULE FAILED: One or more conditions failed`)
        return false
      }
    } else {
      this.logger.log(`❌ CPU Rule - Not enough observations: ${observations.length} < ${period}`)
      return false
    }
  }
}
