import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsEcsClusterService } from './aws/aws.service'
import AwsPlatformEcsClusterTransform from '@common/transforms/aws/platform-ecs-cluster.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class EcsClusterService implements CloudResourceInterface {
  private logger = new Logger(EcsClusterService.name)
  constructor(private readonly awsEcsClusterService: AwsEcsClusterService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const ecsCluster = await this.awsEcsClusterService.fetchAll(integration)
        const awsTransform = ecsCluster?.cloudData.map((item) => ({
          ...AwsPlatformEcsClusterTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: ecsCluster.regions,
          syncStatus: ecsCluster.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
