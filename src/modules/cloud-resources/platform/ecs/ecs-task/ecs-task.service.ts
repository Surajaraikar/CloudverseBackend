import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsEcsTaskService } from './aws/aws.service'
import AwsPlatformEcsTaskTransform from '@common/transforms/aws/platform-ecs-task.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class EcsTaskService implements CloudResourceInterface {
  private logger = new Logger(EcsTaskService.name)
  constructor(private readonly awsEcsTaskService: AwsEcsTaskService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const ecsTask = await this.awsEcsTaskService.fetchAll(integration)
        const awsTransform = ecsTask?.cloudData.map((item) => ({
          ...AwsPlatformEcsTaskTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: ecsTask.regions,
          syncStatus: ecsTask.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
