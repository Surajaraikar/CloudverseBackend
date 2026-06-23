import { Module } from '@nestjs/common'
import { RegionMappingService } from './region-mapping.service'
import { RegionMappingResolver } from './region-mapping.resolver'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'

@Module({
  imports: [RedisCacheModule],
  providers: [RegionMappingResolver, RegionMappingService],
  exports: [RegionMappingService],
})
export class RegionMappingModule {}
