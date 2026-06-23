import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { AwsElementalMediaLiveInputSecurityGroupService } from './aws/aws.elemental-medialive-input-security-group.service'
import AwsPlatformElementalMediaLiveInputSecurityGroupTransform from '@common/transforms/aws/platform-elemental-medialive-input-security-group.transform'

@Injectable()
export class ElementalMediaLiveInputSecurityGroupService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsElementalMediaLiveInputSecurityGroupService: AwsElementalMediaLiveInputSecurityGroupService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsElementalMediaLiveInputSecurityGroupService.fetchAll(
            integration,
          )
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsPlatformElementalMediaLiveInputSecurityGroupTransform(item),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  private logger = new Logger(ElementalMediaLiveInputSecurityGroupService.name)
}
