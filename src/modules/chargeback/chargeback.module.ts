import { Module } from '@nestjs/common'

import { ChargebackResolver } from './chargeback.resolver'
import { ChargebackService } from './chargeback.service'
import { ChargebackPoolResolver } from './pools/chargeback-pool.resolver'
import { ChargebackPoolService } from './pools/chargeback-pool.service'
import { ChargebackRuleResolver } from './rules/chargeback-rule.resolver'
import { ChargebackRuleService } from './rules/chargeback-rule.service'
import { ChargebackLedgerResolver } from './ledger/chargeback-ledger.resolver'
import { ChargebackLedgerService } from './ledger/chargeback-ledger.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

@Module({
  imports: [RedisCacheModule],
  providers: [
    ChargebackResolver,
    ChargebackService,
    ChargebackPoolResolver,
    ChargebackPoolService,
    ChargebackRuleResolver,
    ChargebackRuleService,
    ChargebackLedgerResolver,
    ChargebackLedgerService,
  ],
})
export class ChargebackModule {}
