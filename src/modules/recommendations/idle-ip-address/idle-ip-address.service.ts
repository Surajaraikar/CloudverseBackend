import { Injectable, Logger } from '@nestjs/common'
import { RecommenderInterface } from '../../../common/interfaces/recommender.interface'
import { RecommendationCreateInterface } from '../../../common/interfaces/recommendation.interface'
import { CloudProvider } from '@prisma/client'
import { GcpIdleIpAddressRecommendationService as GcpIpAddrRecommender } from './gcp/idle-ip-address-gcp.service'
import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import GcpIdleIpAddressRecommendationTransform from '../../../common/transforms/gcp/idle-ip-address-recommendation.transform'

@Injectable()
export class IdleIpAddressService implements RecommenderInterface {
  private readonly logger = new Logger(IdleIpAddressService.name)
  constructor(private readonly gcpIpAddrRecommender: GcpIpAddrRecommender) {}

  async fetchAll(
    jobInfoId: number,
    integration,
  ): Promise<RecommendationCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.gcpIpAddrRecommender.fetchAll(integration)
        const recIdResourceIdMap =
          await this.gcpIpAddrRecommender.getRecommendationIdResourceDataMap(
            integration,
            data,
            ResourceTypeEnum.CE_ELASTIC_IP,
          )

        return data
          .map((r) => ({
            ...GcpIdleIpAddressRecommendationTransform(r),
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
          `Idle IP Address Recommendation not supported for provider ${provider} integration ${integration.id} jobInfo ${jobInfoId}`,
        )
        return []
      }
    }
  }
}
