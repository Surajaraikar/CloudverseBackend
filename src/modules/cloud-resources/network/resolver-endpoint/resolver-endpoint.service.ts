import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AwsRoute53ResolverEndpointService } from './aws/aws.service'
import AwsNetworkRoute53ResolverEndpointTransform from '@common/transforms/aws/network-route53-resolver-endpoint.transform'

@Injectable()
export class ResolverEndpointService implements CloudResourceInterface {
  private logger = new Logger(ResolverEndpointService.name)
  constructor(
    private readonly awsRoute53ResolverEndpointService: AwsRoute53ResolverEndpointService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const resolverEndpoints =
          await this.awsRoute53ResolverEndpointService.fetchAll(integration)

        const awsTransformResolverEndpoints = resolverEndpoints?.cloudData.map(
          (resolverEndpoint) => ({
            ...AwsNetworkRoute53ResolverEndpointTransform(resolverEndpoint),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformResolverEndpoints,
          regions: resolverEndpoints.regions,
          syncStatus: resolverEndpoints.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
