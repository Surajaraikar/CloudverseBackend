import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'

@Injectable()
export class RdsDatabaseConnectionsRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.RDS_DATABASE_CONNECTIONS)
  }
}
