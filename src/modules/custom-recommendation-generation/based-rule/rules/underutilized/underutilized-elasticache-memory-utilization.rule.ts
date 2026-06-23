import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'

@Injectable()
export class UnderutilizedElasticacheMemoryUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_MEMORY_UTILIZATION)
  }
}
