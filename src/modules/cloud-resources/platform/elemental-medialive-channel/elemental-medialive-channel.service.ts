import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import AwsPlatformElementalMediaLiveChannelTransform from '@common/transforms/aws/platform-elemental-medialive-channel.transform'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { AwsElementalMediaLiveChannelService } from './aws/aws.elemental-medialive-channel.service'

@Injectable()
export class ElementalMediaLiveChannelService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsElementalMediaLiveChannelService: AwsElementalMediaLiveChannelService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsElementalMediaLiveChannelService.fetchAll(integration)
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsPlatformElementalMediaLiveChannelTransform(item),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  private logger = new Logger(ElementalMediaLiveChannelService.name)
}
