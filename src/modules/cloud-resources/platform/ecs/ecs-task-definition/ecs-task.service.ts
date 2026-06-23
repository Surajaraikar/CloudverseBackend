import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsEcsTaskDefinitionService } from './aws/aws.service'
import AwsPlatformEcsTaskDefinitionTransform from '@common/transforms/aws/platform-ecs-task-definition.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class EcsTaskDefinitionService implements CloudResourceInterface {
  private logger = new Logger(EcsTaskDefinitionService.name)
  constructor(
    private readonly awsEcsTaskDefinitionService: AwsEcsTaskDefinitionService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const ecsTaskDefinition =
          await this.awsEcsTaskDefinitionService.fetchAll(integration)
        const awsTransform = ecsTaskDefinition?.cloudData.map((item) => ({
          ...AwsPlatformEcsTaskDefinitionTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: ecsTaskDefinition.regions,
          syncStatus: ecsTaskDefinition.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
