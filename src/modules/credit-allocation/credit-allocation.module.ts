import { Module } from '@nestjs/common'
import { CreditAllocationResolver } from './credit-allocation.resolver'
import { CreditAllocationService } from './credit-allocation.service'
import { HelperModule } from '@modules/helper/helper.module'

@Module({
  providers: [CreditAllocationResolver, CreditAllocationService],
  imports: [HelperModule],
  exports: [CreditAllocationService],
})
export class CreditAllocationModule {}
