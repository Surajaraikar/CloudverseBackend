import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '.prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCustomInterface } from '@common/interfaces/resource-data.interface'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AwsMediapackageChannelService } from './aws/aws.service'
import AwsMediapackageChannelTransform from '@common/transforms/aws/platform/mediapackage-channel.transform'

@Injectable()
export class ElementalMediapackageChannelService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsMediapackageChannelService: AwsMediapackageChannelService,
  ) {}

  private logger = new Logger(ElementalMediapackageChannelService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<
    ResourceMetricsDataCreateInterface[] | ResourceDataCustomInterface
  > {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsChannels = await this.awsMediapackageChannelService.fetchAll(
          integration,
        )
        const res = []
        for (const channel of awsChannels.cloudData) {
          res.push({
            ...AwsMediapackageChannelTransform(channel),
            jobInfoId,
          })
        }

        return {
          cloudData: res,
          regions: awsChannels.regions,
          syncStatus: awsChannels.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
