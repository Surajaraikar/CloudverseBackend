import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'

@Injectable()
export class IdleMemorystoreIdleDaysRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_MEMORYSTORE_IDLE_DAYS)
  }
}