import { Module } from '@nestjs/common'
import { SavingsAllocationService } from './savings-allocation.service'
import { SavingsAllocationResolver } from './savings-allocation.resolver'

@Module({
  providers: [SavingsAllocationResolver, SavingsAllocationService],
  exports: [],
})
export class SavingsAllocationModule {}
