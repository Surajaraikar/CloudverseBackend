import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import AwsRdsEventSubscriptionTransform from '@common/transforms/aws/rds-event-subscription.transfrom'
import { AwsRdsEventSubsciptionService } from './aws/aws.service'

@Injectable()
export class RdsEventSubscriptionService implements CloudResourceInterface {
  private logger = new Logger(RdsEventSubscriptionService.name)
  constructor(
    private readonly awsRdsEventSubsciptionService: AwsRdsEventSubsciptionService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dbEventSubsciptions =
          await this.awsRdsEventSubsciptionService.fetchAll(integration)

        const awsTransformEventSubsciptions =
          dbEventSubsciptions?.cloudData?.map((eventSubsciption) => ({
            ...AwsRdsEventSubscriptionTransform(eventSubsciption),
            jobInfoId,
          }))

        return {
          cloudData: awsTransformEventSubsciptions,
          regions: dbEventSubsciptions.regions,
          syncStatus: dbEventSubsciptions.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
