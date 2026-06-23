import { Injectable } from '@nestjs/common'
import { RecommenderInterface } from '../../../common/interfaces/recommender.interface'
import { CloudProvider, Integration } from '@prisma/client'
import { RecommendationCreateInterface } from '../../../common/interfaces/recommendation.interface'
import { GcpIdlePdRecommendationService } from './gcp/idle-pd-gcp.service'
import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import GcpIdlePdRecommendationTransform from '../../../common/transforms/gcp/idle-pd-recommendation.transform'
import { AzureIdleDiskRecommendationService } from './azure/idle-disk-azure.service'
import AzureIdleDiskRecommendationTransform from '../../../common/transforms/azure/idle-disk-recommendation.transform'

@Injectable()
export class IdlePdService implements RecommenderInterface {
  constructor(
    private readonly gcpIdlePdRecommendationService: GcpIdlePdRecommendationService,
    private readonly azureIdleDiskRecommendationService: AzureIdleDiskRecommendationService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.gcpIdlePdRecommendationService.fetchAll(
          integration,
        )
        const recIdResourceIdMap =
          await this.gcpIdlePdRecommendationService.getRecommendationIdResourceDataMap(
            integration,
            data,
            ResourceTypeEnum.CE_VOLUME,
          )

        return data
          .map((r) => ({
            ...GcpIdlePdRecommendationTransform(r),
            resourceDataId:
              recIdResourceIdMap[
                GcpIdlePdRecommendationService._extractRecommendationId(r)
              ],
            jobInfoId,
          }))
          .filter((r) => r.resourceDataId)
      }
      case CloudProvider.AZURE: {
        const data = await this.azureIdleDiskRecommendationService.fetchAll(
          integration,
        )
        // Use map to easy to find the id and region of the resource from resource's cloud id
        const recIdResourceIdMap =
          await this.azureIdleDiskRecommendationService.getRecommendationIdResourceDataMap(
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
            ...AzureIdleDiskRecommendationTransform(recommendation),
            resourceDataId: resourceMap?.id,
            regionId: resourceMap?.regionId,
          }
          return res
        })
      }
      default:
        // Not supported provider
        return []
    }
  }
}
