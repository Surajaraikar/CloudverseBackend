import { CommonCostAllocationService } from './common-cost-allocation.service'
import { Module } from '@nestjs/common'
import { CommonCostAllocationResolver } from './common-cost-allocation.resolver'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

@Module({
  imports: [CommonCostAllocationModule, RedisCacheModule],
  providers: [CommonCostAllocationService, CommonCostAllocationResolver],
  exports: [CommonCostAllocationService],
})
export class CommonCostAllocationModule {}
