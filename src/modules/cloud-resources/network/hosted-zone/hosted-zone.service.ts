import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AwsHostedZoneService } from './aws/aws.service'
import { CloudResourceInterface } from './../../../../common/interfaces/cloud-resource.interface'
import { Injectable, Logger } from '@nestjs/common'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '@prisma/client'
import AwsNetworkHostedZoneTransform from '@common/transforms/aws/network-hosted-zone.transform'

@Injectable()
export class HostedZoneService implements CloudResourceInterface {
  constructor(private readonly awsHostedZoneService: AwsHostedZoneService) {}

  private logger = new Logger(HostedZoneService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsHostedZones = await this.awsHostedZoneService.fetchAll(
          integration,
        )

        return awsHostedZones.map((hostedZone) => ({
          jobInfoId,
          ...AwsNetworkHostedZoneTransform(hostedZone),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
