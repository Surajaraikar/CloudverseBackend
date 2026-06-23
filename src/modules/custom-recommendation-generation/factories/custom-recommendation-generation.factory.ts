import { Injectable, Logger } from '@nestjs/common'
import { ISyncFactory } from '../../base/sync-factory.interface'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { IdleResourceService } from '../idle/idle-resource.service'
import { PurchasePlanningService } from '../purchase-planning/purchase-planning.service'
import { UnderutilizedService } from '../underutilized/underutilized.service'
import { AhbService } from '../ahb/ahb.service'
import {AzAppService} from '../az-app-service/az-app-service.service'
import { DataTransferService } from '../data-transfer/data-transfer.service'
import { BigQueryRecommendationService } from '../bigquery/bigquery.service'
import { SpotRecommendationService } from '../spot-recommendation/spot-recommendation.service'

@Injectable()
export class CustomRecommendationGenerationFactory implements ISyncFactory {
  private logger = new Logger(CustomRecommendationGenerationFactory.name)

  constructor(
    private readonly idleResource: IdleResourceService,
    private readonly underutilizedService: UnderutilizedService,
    private readonly purchasePlanningService: PurchasePlanningService,
    private readonly ahbService: AhbService,
    private readonly azAppService: AzAppService,
    private readonly dataTransferService: DataTransferService,
    private readonly bigQueryService: BigQueryRecommendationService,
    private readonly spotRecommendationService: SpotRecommendationService,
  ) {}

  getCloudService(name: string, provider: CloudProvider): RecommenderInterface {
    switch (name) {
      case ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_IDLE: {
        return this.idleResource
      }

      case ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_PURCHASE_PLANNING: {
        return this.purchasePlanningService
      }

      case ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_UNDERUTILISED: {
        return this.underutilizedService
      }

      case ResourceTypeEnum.AHB_RECOMMENDATION: {
        return this.ahbService
      }
      case ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_AZURE_APP_SERVICE: {
        return this.azAppService
      }
      case ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_DATA_TRANSFER: {
        return this.dataTransferService
      }
      case ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_BIG_QUERY: {
        return this.bigQueryService
      }
      case ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_SPOT: {
        return this.spotRecommendationService
      }

      default:
        this.logger.warn(`Service ${name} not found!`)
        return null
    }
  }
}
