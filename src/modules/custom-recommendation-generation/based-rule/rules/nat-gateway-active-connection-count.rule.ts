import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'

@Injectable()
export class NatGatewayActiveConnectionCountRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.NAT_GATEWAY_ACTIVE_CONNECTION_COUNT)
  }
}
