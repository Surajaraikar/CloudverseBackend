import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudProvider,
  Integration,
  JobStatus,
  ResourceDataState,
} from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import {
  GetSubscriptionAttributesCommand,
  ListSubscriptionsCommand,
  ListSubscriptionsCommandOutput,
  ListSubscriptionsInput,
  SNSClient,
} from '@aws-sdk/client-sns'

@Injectable()
export class SNSSubscriptionService implements CloudResourceInterface {
  private logger = new Logger(SNSSubscriptionService.name)

  constructor(
    private readonly clientAccountService: ClientAccountService,
    private readonly securityService: SecurityService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        // List SNS Subscriptions from AWS (raw data)
        const response = await this.listSubscriptions(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: response.cloudData,
          regions: response.regions,
          syncStatus: response.syncStatus,
        }
      }
      default:
        this.logger.debug(`Job ${jobInfoId} not implement in ${provider}`)
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listSubscriptions(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching SNS subscriptions from ${name} (${id})`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    try {
      for (const region of enabledRegions) {
        const snsClient = new SNSClient({
          region,
          credentials: decryptedCredentials,
        })

        let response: ListSubscriptionsCommandOutput
        do {
          const input: ListSubscriptionsInput = {
            NextToken: response?.NextToken,
          }
          const command = new ListSubscriptionsCommand(input)
          response = await snsClient.send(command)

          const subscriptions = response.Subscriptions
          for (const subscription of subscriptions) {
            // describe subscription detail
            const subscriptionArn = subscription.SubscriptionArn

            const command = new GetSubscriptionAttributesCommand({
              SubscriptionArn: subscriptionArn,
            })
            const response = await snsClient.send(command)
            const subscriptionAttributes = response.Attributes

            const subscriptionName =
              subscriptionArn.split(':').pop() || subscriptionArn

            cloudData.push({
              cloudId: subscriptionArn,
              name: subscriptionName,
              jobInfoId,
              regionId: region,
              resourceState: ResourceDataState.UNKNOWN,
              variant: subscriptionAttributes,
            })
          }
        } while (response.NextToken)

        listRegionSyncSuccess.push(region)
      }
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Fetching SNS subscriptions from ${name} (${id})`,
        error.stack,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    return {
      cloudData,
      syncStatus,
      regions: listRegionSyncSuccess,
    }
  }
}
