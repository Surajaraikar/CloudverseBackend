import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { AwsElementalMediaConnectFlowService } from './aws/aws.elemental-mediaconnect-flow.service'
import AwsPlatformElementalMediaConnectFlowTransform from '@common/transforms/aws/platform-elemental-mediaconnect-flow.transform'

@Injectable()
export class ElementalMediaConnectFlowService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsElementalMediaConnectFlowService: AwsElementalMediaConnectFlowService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsElementalMediaConnectFlowService.fetchAll(integration)
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsPlatformElementalMediaConnectFlowTransform(item),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  private logger = new Logger(ElementalMediaConnectFlowService.name)
}
