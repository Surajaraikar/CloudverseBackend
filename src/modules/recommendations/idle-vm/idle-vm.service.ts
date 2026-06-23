import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { RecommendationCreateInterface } from '../../../common/interfaces/recommendation.interface'
import { RecommenderInterface } from '../../../common/interfaces/recommender.interface'
import { GcpIdleVmRecommendationService } from './gcp/idle-vm-gcp.service'
import GcpIdleResourceRecommendationTransform from '../../../common/transforms/gcp/idle-vm-recommendation.transform'
import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { AzureIdleVmRecommendationService } from './azure/idle-vm-azure.service'
import AzureIdleVmRecommendationTransform from '../../../common/transforms/azure/idle-vm-recommendation.transform'

@Injectable()
export class IdleVmService implements RecommenderInterface {
  private readonly logger = new Logger(IdleVmService.name)
  constructor(
    private readonly gcpIdleVmRecommendationService: GcpIdleVmRecommendationService,
    private readonly azureIdleVmRecommendationService: AzureIdleVmRecommendationService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.gcpIdleVmRecommendationService.fetchAll(
          integration,
        )
        const recIdResourceIdMap =
          await this.gcpIdleVmRecommendationService.getRecommendationIdResourceDataMap(
            integration,
            data,
            ResourceTypeEnum.CE_INSTANCE,
          )

        return data
          .map((r) => ({
            ...GcpIdleResourceRecommendationTransform(r),
            resourceDataId:
              recIdResourceIdMap[
                GcpIdleVmRecommendationService._extractRecommendationId(r)
              ],
            jobInfoId,
          }))
          .filter((r) => r.resourceDataId)
      }
      case CloudProvider.AZURE: {
        const data = await this.azureIdleVmRecommendationService.fetchAll(
          integration,
        )
        // Use map to easy to find the id and region of the resource from resource's cloud id
        const recIdResourceIdMap =
          await this.azureIdleVmRecommendationService.getRecommendationIdResourceDataMap(
            integration,
            data.map((r) => r.resourceMetadata.resourceId),
          )
        return data.map((recommendation) => {
          const resourceMap =
            recIdResourceIdMap[
              recommendation.resourceMetadata?.resourceId?.toLowerCase()
            ]
          const res = {
            jobInfoId,
            ...AzureIdleVmRecommendationTransform(recommendation),
            resourceDataId: resourceMap?.id,
            regionId: resourceMap?.regionId,
          }
          return res
        })
      }
      default: {
        this.logger.warn(
          `Idle VM Recommendation not supported for provider ${provider}`,
        )
        return []
      }
    }
  }
}
