import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsEcsContainerInstanceService } from './aws/aws.service'
import AwsPlatformEcsContainerInstanceTransform from '@common/transforms/aws/platform-ecs-container-instance.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class EcsContainerInstanceService implements CloudResourceInterface {
  private logger = new Logger(EcsContainerInstanceService.name)
  constructor(
    private readonly awsEcsContainerInstanceService: AwsEcsContainerInstanceService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const ecsContainerInstance =
          await this.awsEcsContainerInstanceService.fetchAll(integration)
        const awsTransform = ecsContainerInstance?.cloudData.map((item) => ({
          ...AwsPlatformEcsContainerInstanceTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: ecsContainerInstance.regions,
          syncStatus: ecsContainerInstance.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
