import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import UnitConvertUtils from '@utils/unit-convert.utils'

@Injectable()
export class NetworkTrafficRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.NETWORK_TRAFFIC)
  }

  convertUnit(val: number, fromUnit: string, toUnit: string): number {
    if (fromUnit != toUnit) {
      switch (this.thresholdResource) {
        case ThresholdResourceEnum.NETWORK_TRAFFIC: {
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
}
