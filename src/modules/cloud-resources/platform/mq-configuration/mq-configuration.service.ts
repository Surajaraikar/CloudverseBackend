import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsMQConfigurationService } from './aws/aws.service'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import AwsPlatformMQConfigurationTransform from '@common/transforms/aws/platform-mq-configuration.transform'

@Injectable()
export class MqConfigurationService implements CloudResourceInterface {
  private logger = new Logger(MqConfigurationService.name)
  constructor(
    private readonly awsMQConfigurationService: AwsMQConfigurationService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const mqConfigurations = await this.awsMQConfigurationService.fetchAll(
          integration,
        )

        const awsTransformMqConfigurations = mqConfigurations?.cloudData.map(
          (mqConfiguration) => ({
            ...AwsPlatformMQConfigurationTransform(mqConfiguration),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformMqConfigurations,
          regions: mqConfigurations.regions,
          syncStatus: mqConfigurations.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
