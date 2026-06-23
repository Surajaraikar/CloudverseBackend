import { Module } from '@nestjs/common'
import { JobInfoModule } from '../job-info/job-info.module'
import { CustomRecommendationGenerationService } from './custom-recommendation-generation.service'
import { CustomRecommendationGenerationResolver } from './custom-recommendation-generation.resolver'
import { CustomRecommendationGenerationFactory } from './factories/custom-recommendation-generation.factory'
import { IdleResourceModule } from './idle/idle-resource.module'
import { PurchasePlanningModule } from './purchase-planning/purchase-planning.module'
import { UnderutilizedModule } from './underutilized/underutilized.module'
import { CustomRecommendationController } from './custom-recommendation-generation.controller'
import { BigQueryRecommendationService } from './bigquery/bigquery.service'
import { AhbModule } from './ahb/ahb.module'
import {AzAppServiceModule} from './az-app-service/az-app-service.module'
import { DataTransferModule } from './data-transfer/data-transfer.module'
import { SpotRecommendationModule } from './spot-recommendation/spot-recommendation.module'
@Module({
  imports: [
    JobInfoModule,
    IdleResourceModule,
    PurchasePlanningModule,
    UnderutilizedModule,
    AhbModule,
    AzAppServiceModule,
    DataTransferModule,
    SpotRecommendationModule,
  ],
  controllers: [CustomRecommendationController],
  providers: [
    CustomRecommendationGenerationResolver,
    CustomRecommendationGenerationService,
    CustomRecommendationGenerationFactory,
    BigQueryRecommendationService,
  ],
  exports: [CustomRecommendationGenerationService],
})
export class CustomRecommendationGenerationModule {}
