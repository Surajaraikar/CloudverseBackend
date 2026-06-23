import { Injectable, Logger } from '@nestjs/common'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { CloudProvider, Integration, JobStatus } from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import {
  GetQueueAttributesCommand,
  GetQueueAttributesCommandInput,
  ListQueuesCommand,
  ListQueueTagsCommand,
  QueueAttributeName,
  SQSClient,
} from '@aws-sdk/client-sqs'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

@Injectable()
export class SQSQueueService implements CloudResourceInterface {
  private logger = new Logger(SQSQueueService.name)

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
        const response = await this.listQueues(integration, jobInfoId)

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

  // list queues from AWS
  private async listQueuesFromAWS(
    sqsClient: SQSClient,
  ): Promise<Array<string>> {
    const input = {}
    const command = new ListQueuesCommand(input)
    const response = await sqsClient.send(command)
    return response.QueueUrls || []
  }

  // get queue attributes from AWS
  private async getQueueAttributesFromAWS(
    sqsClient: SQSClient,
    queueUrl: string,
  ): Promise<Partial<Record<QueueAttributeName, string>>> {
    const input: GetQueueAttributesCommandInput = {
      QueueUrl: queueUrl,
      AttributeNames: ['All'],
    }
    const command = new GetQueueAttributesCommand(input)
    const response = await sqsClient.send(command)
    return response.Attributes
  }

  private async getQueueTagsFromAWS(
    sqsClient: SQSClient,
    queueUrl: string,
  ): Promise<Partial<Record<string, string>>> {
    const tagsInput = {
      QueueUrl: queueUrl,
    }
    const tagsCommand = new ListQueueTagsCommand(tagsInput)
    const tagsResponse = await sqsClient.send(tagsCommand)
    return tagsResponse.Tags
  }

  // TODO: nextToken for pagination
  async listQueues(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const credentialData = await this.securityService.decrypt(
      credentials as CipherData,
    )

    // get list enabled regions
    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching SQS queues with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    try {
      for (const region of enabledRegions) {
        const sqsClient = new SQSClient({
          region,
          credentials: credentialData,
        })

        const queuesUrls = await this.listQueuesFromAWS(sqsClient)
        if (queuesUrls?.length > 0) {
          for (const queueUrl of queuesUrls) {
            const queueName = queueUrl.split('/').pop()

            // get queue attributes
            const attributes = await this.getQueueAttributesFromAWS(
              sqsClient,
              queueUrl,
            )

            attributes['Tags'] = await this.getQueueTagsFromAWS(
              sqsClient,
              queueUrl,
            )
            attributes['region'] = region
            attributes['QueueUrl'] = queueUrl // add QueueUrl to attributes for tagging resource

            // push to cloudData
            cloudData.push({
              cloudId: attributes.QueueArn,
              name: queueName,
              jobInfoId,
              regionId: region,
              resourceState: ResourceDataState.UNKNOWN,
              variant: attributes,
            })
          }
        }

        // add the region sync success to listRegionSyncSuccess
        listRegionSyncSuccess.push(region)
      }
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Fetching SQS Queues from name: ${name}, id: ${id}`,
        error.stack,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    // raise error if all regions failed to sync
    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Failed to sync SQS Queues from name: ${name}, id: ${id}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }
}
