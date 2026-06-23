import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataCustomInterface } from '@common/interfaces/resource-data.interface'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import AwsMediapackageOriginEndpointTransform from '@common/transforms/aws/platform/mediapackage-origin-endpoint.transform'
import { AwsMediapackageOriginEndpointService } from './aws/aws.service'

@Injectable()
export class ElementalMediapackageOriginEndpointService {
  constructor(
    private readonly awsMediapackageOriginEndpointService: AwsMediapackageOriginEndpointService,
  ) {}

  private logger = new Logger(ElementalMediapackageOriginEndpointService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<
    ResourceMetricsDataCreateInterface[] | ResourceDataCustomInterface
  > {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsOriginEndpoints =
          await this.awsMediapackageOriginEndpointService.fetchAll(integration)
        const res = []
        for (const originEndpoint of awsOriginEndpoints.cloudData) {
          res.push({
            ...AwsMediapackageOriginEndpointTransform(originEndpoint),
            jobInfoId,
          })
        }

        return {
          cloudData: res,
          regions: awsOriginEndpoints.regions,
          syncStatus: awsOriginEndpoints.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
