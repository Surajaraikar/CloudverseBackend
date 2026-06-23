import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsEcsServiceService } from './aws/aws.service'
import AwsPlatformEcsServiceTransform from '@common/transforms/aws/platform-ecs-service.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class EcsServiceService implements CloudResourceInterface {
  private logger = new Logger(EcsServiceService.name)
  constructor(private readonly awsEcsServiceService: AwsEcsServiceService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const ecsService = await this.awsEcsServiceService.fetchAll(integration)
        const awsTransform = ecsService?.cloudData.map((item) => ({
          ...AwsPlatformEcsServiceTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: ecsService.regions,
          syncStatus: ecsService.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
