import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaStoreContainerService } from './aws/aws.elemental-mediastore-container.service'
import AwsPlatformElementalMediaStoreContainerTransform from '@common/transforms/aws/platform-elemental-mediastore-container.transform'

@Injectable()
export class ElementalMediaStoreContainerService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsPlatformElementalMediaStoreContainerService: AwsPlatformElementalMediaStoreContainerService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsPlatformElementalMediaStoreContainerService.fetchAll(
            integration,
          )
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsPlatformElementalMediaStoreContainerTransform(item),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  private logger = new Logger(ElementalMediaStoreContainerService.name)
}
