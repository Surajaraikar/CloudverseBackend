import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'

@Injectable()
export class IdleElasticacheCpuUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_ELASTICACHE_CPU_UTILIZATION)
  }
}