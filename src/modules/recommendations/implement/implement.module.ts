import { Module } from '@nestjs/common'
import { ImplementRecommendService } from './implement.service'

@Module({
  imports: [],
  providers: [ImplementRecommendService],
  exports: [ImplementRecommendService],
})
export class ImplementRecommendationModule {}
