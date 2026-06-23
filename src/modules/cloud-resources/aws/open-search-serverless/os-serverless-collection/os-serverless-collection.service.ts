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
  OpenSearchServerlessClient,
  ListCollectionsCommand,
  BatchGetCollectionCommand,
  CollectionSummary,
  CollectionDetail,
} from '@aws-sdk/client-opensearchserverless'

@Injectable()
export class OpenSearchServerlessCollectionService
  implements CloudResourceInterface
{
  private logger = new Logger(OpenSearchServerlessCollectionService.name)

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
        // List Stack from AWS (raw data)
        const response = await this.getListDataResources(integration, jobInfoId)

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

  async getListDataResources(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching OpenSearch Serverless Collection with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    for (const region of enabledRegions) {
      try {
        const awsClient = new OpenSearchServerlessClient({
          region,
          credentials: decryptedCredentials,
        })
        const collectionSummarys = await this.getListCollectionFromAWS(
          awsClient,
        )

        if (collectionSummarys.length === 0) {
          continue
        }

        const collections = await this.getListCollectionDetailFromAWS(
          awsClient,
          collectionSummarys.map((m) => m.id),
        )

        for (const col of collections) {
          col['region'] = region
          col['arn'] = col.arn
          col['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            col.arn,
            region,
          )

          cloudData.push({
            cloudId: col.id,
            name: col.name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: col,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch Serverless Collection with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch Serverless Collection with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch Serverless Collection with name ${name} and id ${id}, error messages: ${errorMessages.join(
          ', ',
        )}`,
      )
    }

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getListCollectionDetailFromAWS(
    client: OpenSearchServerlessClient,
    ids: string[],
  ): Promise<Array<CollectionDetail>> {
    const command = new BatchGetCollectionCommand({ ids })
    const response = await client.send(command)
    return response.collectionDetails
  }

  private async getListCollectionFromAWS(
    client: OpenSearchServerlessClient,
  ): Promise<Array<CollectionSummary>> {
    const collections: Array<CollectionSummary> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListCollectionsCommand({ nextToken })
      const response = await client.send(command)

      nextToken = response.nextToken

      collections.push(...response.collectionSummaries)
    } while (nextToken)
    return collections
  }
}
