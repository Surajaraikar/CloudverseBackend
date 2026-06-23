import { Module } from '@nestjs/common'
import { SnapshotRecommendationService } from './snapshot-recommendation.service'

@Module({
  providers: [SnapshotRecommendationService],
  exports: [SnapshotRecommendationService],
})
export class SnapshotRecommendationModule {}
