import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import AwsPlatformElementalMediaLiveInputTransform from '@common/transforms/aws/platform-elemental-medialive-input.transform'
import { AwsElementalMediaLiveInputService } from './aws/aws.elemental-medialive-input.service'

@Injectable()
export class ElementalMediaLiveInputService implements CloudResourceInterface {
  constructor(
    private readonly awsElementalMediaLiveInputService: AwsElementalMediaLiveInputService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsElementalMediaLiveInputService.fetchAll(integration)
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsPlatformElementalMediaLiveInputTransform(item),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  private logger = new Logger(ElementalMediaLiveInputService.name)
}
