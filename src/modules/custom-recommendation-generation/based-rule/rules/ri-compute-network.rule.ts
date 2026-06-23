import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import moment from 'moment'
import { ResourceData } from '@prisma/client'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import UnitConvertUtils from '@utils/unit-convert.utils'

@Injectable()
export class RIComputeNetworkRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.RI_COMPUTE_NETWORK)
  }

  convertUnit(val: number, fromUnit: string, toUnit: string): number {
    if (fromUnit !== toUnit) {
      switch (this.thresholdResource) {
        case ThresholdResourceEnum.RI_COMPUTE_NETWORK: {
          const from = this.convertUntilStandard(fromUnit)
          const to = this.convertUntilStandard(toUnit)
          if (from && to) {
            return UnitConvertUtils.digitalUnitConvert(val, { from, to })
          }
          return val
        }
        default:
          return val
      }
    }
    return val
  }

  async validate(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    try {
      const period = await this.getPeriod(resourceData, rule)
      // Fetch network traffic observations for the period
      const observations = await this.prisma.thresholdObservation.findMany({
        where: {
          thresholdResource: {
            type: ThresholdResourceEnum.COMPUTE_NETWORK,
          },
          resourceDataId: resourceData.id,
          datetime: {
            lte: moment().startOf('day').toISOString(),
            gte: moment().subtract(period, 'days').startOf('day').toISOString(),
          },
        },
      })

      if (observations.length >= period) {
        const sumVal = observations.reduce(
          (sum, item) => sum + this.convertUnit(item.value, item.unit, rule.unit),
          0,
        )

        const avgVal = sumVal / observations.length
        // For RI recommendations, we want high network usage
        if (avgVal >= rule.value) {
          return true
        }
      }
      return false
    } catch (error) {
      console.error('Error validating RI compute network rule:', error)
      return false
    }
  }

  async getPeriod(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<number> {
    try {
      const setting = await this.getSetting(resourceData, rule)
      const age = setting[ThresholdCategoryEnum.PURCHASE_PLANNING_RI]?.find(
        (item) => item.thresholdResource.type === ThresholdResourceEnum.RI_AGE,
      )
      
      if (age?.value) {
        return age.value
      }
      
      return await super.getPeriod(resourceData, rule)
    } catch (error) {
      console.error('Error getting period for RI compute network rule:', error)
      return 30 // Default fallback period
    }
  }
}
