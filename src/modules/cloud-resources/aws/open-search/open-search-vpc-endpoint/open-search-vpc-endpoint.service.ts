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
  OpenSearchClient,
  DescribeVpcEndpointsCommand,
  ListVpcEndpointsCommand,
  VpcEndpointSummary,
  VpcEndpoint,
} from '@aws-sdk/client-opensearch'

@Injectable()
export class OpenSearchVPCEndpointService implements CloudResourceInterface {
  private logger = new Logger(OpenSearchVPCEndpointService.name)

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
        // List from AWS (raw data)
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
      `Job ${jobInfoId} - Fetching OpenSearch VPCEndpoint with name ${name} and id ${id}`,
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
        const awsClient = new OpenSearchClient({
          region,
          credentials: decryptedCredentials,
        })

        const listVPCSumary = await this.getListSumaryVPCEndpointsFromAWS(
          awsClient,
        )
        const vpcIds = listVPCSumary.map((m) => m.VpcEndpointId)

        const vpcEndpoints = await this.getListVPCEndpointsFromAWS(
          awsClient,
          vpcIds,
        )

        for (const vpc of vpcEndpoints) {
          const arn = `arn:aws:es:${region}:${cloudIdentity}:vpcend-point/${vpc.VpcEndpointId}`
          vpc['region'] = region
          vpc['arn'] = arn

          cloudData.push({
            cloudId: arn,
            name: vpc.VpcEndpointId,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: vpc,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch VPCEndpoint with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch VPCEndpoint with name ${name} and id ${id} in region ${region}, error ${error}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch VPCEndpoint with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListVPCEndpointsFromAWS(
    client: OpenSearchClient,
    vpcIds: string[],
  ): Promise<Array<VpcEndpoint>> {
    const endpoints: Array<VpcEndpoint> = []

    const command = new DescribeVpcEndpointsCommand({
      VpcEndpointIds: vpcIds,
    })

    const response = await client.send(command)

    endpoints.push(...response.VpcEndpoints)
    return endpoints
  }

  private async getListSumaryVPCEndpointsFromAWS(
    client: OpenSearchClient,
  ): Promise<Array<VpcEndpointSummary>> {
    const endpoints: Array<VpcEndpointSummary> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListVpcEndpointsCommand({})
      const response = await client.send(command)

      nextToken = response.NextToken

      endpoints.push(...response.VpcEndpointSummaryList)
    } while (nextToken)
    return endpoints
  }
}
