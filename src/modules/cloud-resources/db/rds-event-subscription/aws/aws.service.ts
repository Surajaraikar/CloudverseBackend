import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  EventSubscription,
  DescribeEventSubscriptionsCommand,
  ListTagsForResourceCommand,
  RDSClient,
} from '@aws-sdk/client-rds'
import { Integration } from '@prisma/client'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { GetRdsEventSubscriptionDto } from './dto/get-rds-event-subscription.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRdsEventSubsciptionService
  implements CloudApiMethodsInterface<EventSubscription>
{
  private logger = new Logger(AwsRdsEventSubsciptionService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<EventSubscription>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let EventSubscriptions = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const rdsEventSubscriptions =
            await this.getAwsRdsEventSubscriptionsByRegion(
              credentials as CipherData,
              region,
            )

          rdsEventSubscriptions.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          EventSubscriptions = [...EventSubscriptions, ...rdsEventSubscriptions]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS Event Subscription => ${EventSubscriptions.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_EVENT_SUBSCRIPTION} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS Event Subscription orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: EventSubscriptions,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsEventSubscriptionsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<EventSubscription[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsEventSubscriptions(client, [])
  }

  private async getAwsRdsEventSubscriptions(
    client: RDSClient,
    results: EventSubscription[],
    marker?: string,
  ): Promise<EventSubscription[]> {
    const dto = new GetRdsEventSubscriptionDto(marker)
    const command = new DescribeEventSubscriptionsCommand(dto.toAwsParams())
    try {
      const { EventSubscriptionsList, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(EventSubscriptionsList)) {
        for (const eventSubscription of EventSubscriptionsList) {
          const listTagCommand = new ListTagsForResourceCommand({
            ResourceName: eventSubscription.EventSubscriptionArn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn(
              'Get Aws Rds Event Subscription Tag failed ',
              error,
            )
          }
          const eventSubscriptionWithTag = eventSubscription as any
          eventSubscriptionWithTag.TagList = rs?.TagList || []

          results = [...results, eventSubscriptionWithTag]
        }
      }
      if (Marker) {
        return await this.getAwsRdsEventSubscriptions(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
