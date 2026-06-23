import { Module } from '@nestjs/common'
import { CommonServiceMappingController } from './common-service-mapping.controller'
import { CommonServiceMappingService } from './common-service-mapping.service'
import { CommonServiceMappingResolver } from './common-service-mapping.resolver'
import { CostDailyModule } from '@modules/cloud-cost/cost-daily/cost-daily.module'
import { RecommendationsModule } from '@modules/recommendations/recommendations.module'
import { CloudResourcesModule } from '../cloud-resources/cloud-resources.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SnapshotCommonServiceModule } from '@modules/snapshot-common-service/snapshot-common-service.module'

@Module({
  imports: [
    CostDailyModule,
    RecommendationsModule,
    CloudResourcesModule,
    RedisCacheModule,
    SnapshotCommonServiceModule,
  ],
  providers: [
    CommonServiceMappingResolver,
    CommonServiceMappingService,
  ],
  controllers: [CommonServiceMappingController],
  exports: [CommonServiceMappingService],
})
export class CommonServiceMappingModule {}
