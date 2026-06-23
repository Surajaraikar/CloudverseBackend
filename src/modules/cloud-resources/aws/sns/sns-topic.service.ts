import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { CloudProvider, Integration, JobStatus } from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import {
  GetTopicAttributesCommand,
  ListTopicsCommand,
  SNSClient,
} from '@aws-sdk/client-sns'
import { SecurityService } from '@modules/security/security.service'
import { ListTopicsCommandInput } from '@aws-sdk/client-sns/dist-types/commands/ListTopicsCommand'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

@Injectable()
export class SNSTopicService implements CloudResourceInterface {
  private logger = new Logger(SNSTopicService.name)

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
        // List SNS topics from AWS (raw data)
        const sns = await this.listTopics(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: sns.cloudData,
          regions: sns.regions,
          syncStatus: sns.syncStatus,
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

  async listTopics(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, orgId, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const enableRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID with SNS services => ${id} - ${name}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS
    try {
      for (const region of enableRegions) {
        const snsClient = new SNSClient({
          region,
          credentials: decryptedCredentials,
        })
        const params: ListTopicsCommandInput = {}
        const listTopicsCommand = new ListTopicsCommand(params)
        const response = await snsClient.send(listTopicsCommand)
        const topics = response.Topics
        for (const topic of topics) {
          const topicArn = topic.TopicArn

          const command = new GetTopicAttributesCommand({
            TopicArn: topicArn,
          })
          const topicAttributes = await snsClient.send(command)
          const attributes = topicAttributes.Attributes

          // add region to attributes -> for tagging resource
          attributes.region = region

          const topicName =
            attributes.DisplayName || attributes.TopicArn.split(':').pop()

          cloudData.push({
            cloudId: topicArn,
            name: topicName,
            jobInfoId,
            regionId: region,
            resourceState: ResourceDataState.UNKNOWN,
            variant: attributes,
          })
        }
        listRegionSyncSuccess.push(region)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_API_GATEWAY_ACCOUNT} ${id}: ${e.message}`,
      )
      errorMessages.push(e.message)
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync API gateway account orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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
