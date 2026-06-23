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
  ListVpcEndpointsCommand,
  BatchGetVpcEndpointCommand,
  VpcEndpointSummary,
  VpcEndpointDetail,
} from '@aws-sdk/client-opensearchserverless'

@Injectable()
export class OpenSearchServerlessVPCEndpointService
  implements CloudResourceInterface
{
  private logger = new Logger(OpenSearchServerlessVPCEndpointService.name)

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
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching OpenSearch Serverless VPC Endpoint with name ${name} and id ${id}`,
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
        const endpointSummaries = await this.getListVPCEndpointFromAWS(
          awsClient,
        )

        if (endpointSummaries.length === 0) {
          continue
        }

        const endpoints = await this.getListVPCEndpointDetailFromAWS(
          awsClient,
          endpointSummaries.map((m) => m.id),
        )

        for (const endpoint of endpoints) {
          const arn = `arn:aws:aoss:${region}:${cloudIdentity}:/vpc-endpoint/${endpoint.id}`

          endpoint['arn'] = arn
          endpoint['region'] = region

          cloudData.push({
            cloudId: arn,
            name: endpoint.name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: endpoint,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch Serverless VPC Endpoint with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch Serverless VPC Endpoint with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch Serverless VPC Endpoint with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListVPCEndpointDetailFromAWS(
    client: OpenSearchServerlessClient,
    ids: string[],
  ): Promise<VpcEndpointDetail[]> {
    const command = new BatchGetVpcEndpointCommand({
      ids,
    })
    const response = await client.send(command)
    return response.vpcEndpointDetails
  }

  private async getListVPCEndpointFromAWS(
    client: OpenSearchServerlessClient,
  ): Promise<Array<VpcEndpointSummary>> {
    const collections: Array<VpcEndpointSummary> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListVpcEndpointsCommand({
        nextToken,
      })
      const response = await client.send(command)

      nextToken = response.nextToken

      collections.push(...response.vpcEndpointSummaries)
    } while (nextToken)
    return collections
  }
}
