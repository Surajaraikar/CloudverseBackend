import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'

@Injectable()
export class IdleAzureCacheIdleDaysRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_AZURE_CACHE_IDLE_DAYS)
  }
}