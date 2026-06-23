import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsMQBrokerService } from './aws/aws.service'
import AwsPlatformMQBrokerTransform from '@common/transforms/aws/platform-mq-broker.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class MqBrokerService implements CloudResourceInterface {
  private logger = new Logger(MqBrokerService.name)
  constructor(private readonly awsMQBrokerService: AwsMQBrokerService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const mqBrokers = await this.awsMQBrokerService.fetchAll(integration)

        const awsTransformMqBrokers = mqBrokers?.cloudData.map((mqBroker) => ({
          ...AwsPlatformMQBrokerTransform(mqBroker),
          jobInfoId,
        }))

        return {
          cloudData: awsTransformMqBrokers,
          regions: mqBrokers.regions,
          syncStatus: mqBrokers.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
