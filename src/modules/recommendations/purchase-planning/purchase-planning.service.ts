import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { RecommendationCreateInterface } from '../../../common/interfaces/recommendation.interface'
import { RecommenderInterface } from '../../../common/interfaces/recommender.interface'
import AzurePurchasePlanningRecommendationTransform from '../../../common/transforms/azure/purchase-planning-recommendation.transform'
import { AzurePurchasePlanningVmRecommendationService } from './azure/purchase-planning-azure.service'

@Injectable()
export class PurchasePlanningService implements RecommenderInterface {
  private readonly logger = new Logger(PurchasePlanningService.name)
  constructor(
    private readonly azurePurchasePlanningRecommendationService: AzurePurchasePlanningVmRecommendationService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const data =
          await this.azurePurchasePlanningRecommendationService.fetchAll(
            integration,
          )
        const res = data.map((recommendation) => ({
          jobInfoId,
          resourceDataId: null,
          ...AzurePurchasePlanningRecommendationTransform(recommendation),
        }))
        return res
      }
      default: {
        this.logger.warn(
          `Purchase Planning Recommendation not supported for provider ${provider}`,
        )
        return []
      }
    }
  }
}
