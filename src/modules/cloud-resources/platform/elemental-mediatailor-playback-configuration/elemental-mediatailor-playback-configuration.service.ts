import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaTailorPlaybackConfigurationService } from './aws/aws.elemental-mediatailor-playback-configuration.service'
import AwsPlatformElementalMediaTailorPlaybackConfigurationTransform from '@common/transforms/aws/platform-elemental-mediatailor-playback-configuration.transform'

@Injectable()
export class ElementalMediaTailorPlaybackConfigurationService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsPlatformElementalMediaTailorPlaybackConfigurationService: AwsPlatformElementalMediaTailorPlaybackConfigurationService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsPlatformElementalMediaTailorPlaybackConfigurationService.fetchAll(
            integration,
          )
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsPlatformElementalMediaTailorPlaybackConfigurationTransform(
            item,
          ),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  private logger = new Logger(
    ElementalMediaTailorPlaybackConfigurationService.name,
  )
}
