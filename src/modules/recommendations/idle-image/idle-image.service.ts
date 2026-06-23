import { Injectable, Logger } from '@nestjs/common'
import { RecommenderInterface } from '../../../common/interfaces/recommender.interface'
import { RecommendationCreateInterface } from '../../../common/interfaces/recommendation.interface'
import { CloudProvider } from '@prisma/client'
import { GcpIdleIpAddressRecommendationService as GcpIpAddrRecommender } from '../idle-ip-address/gcp/idle-ip-address-gcp.service'
import { GcpIdleImageRecommendationService } from './gcp/idle-image-gcp.service'
import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import GcpIdleImageRecommendationTransform from '../../../common/transforms/gcp/idle-image-recommendation.transform'

@Injectable()
export class IdleImageService implements RecommenderInterface {
  private readonly logger = new Logger(IdleImageService.name)

  constructor(
    private readonly gcpImageRecommender: GcpIdleImageRecommendationService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration,
  ): Promise<RecommendationCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.gcpImageRecommender.fetchAll(integration)
        const recIdResourceIdMap =
          await this.gcpImageRecommender.getRecommendationIdResourceDataMap(
            integration,
            data,
            ResourceTypeEnum.CE_IMAGE,
          )

        return data
          .map((r) => ({
            ...GcpIdleImageRecommendationTransform(r),
            resourceDataId:
              recIdResourceIdMap[
                GcpIpAddrRecommender._extractRecommendationId(r)
              ],
            jobInfoId,
          }))
          .filter((r) => r.resourceDataId)
      }
      default: {
        this.logger.warn(
          `Idle Image Recommendation not supported for provider ${provider}, integration ${integration.id}, jobInfo ${jobInfoId}`,
        )
        return []
      }
    }
  }
}
