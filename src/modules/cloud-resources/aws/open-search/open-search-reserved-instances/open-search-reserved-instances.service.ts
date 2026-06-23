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
  DescribeReservedInstancesCommand,
  ReservedInstance,
} from '@aws-sdk/client-opensearch'

@Injectable()
export class OpenSearchReservedInstanceService
  implements CloudResourceInterface
{
  private logger = new Logger(OpenSearchReservedInstanceService.name)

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
      `Job ${jobInfoId} - Fetching OpenSearch Reserved Instance with name ${name} and id ${id}`,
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

        const ReservedInstances = await this.getListReservedInstancesFromAWS(
          awsClient,
        )

        for (const instance of ReservedInstances) {
          const arn = `arn:aws:es:${region}:${cloudIdentity}:reserved-instance/${instance.ReservedInstanceId}`
          instance['region'] = region
          instance['arn'] = arn

          cloudData.push({
            cloudId: arn,
            name: instance.ReservationName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: instance,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch Reserved Instance with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch Reserved Instance with name ${name} and id ${id} in region ${region}, error ${error}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch Reserved Instance with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListReservedInstancesFromAWS(
    client: OpenSearchClient,
  ): Promise<Array<ReservedInstance>> {
    const endpoints: Array<ReservedInstance> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new DescribeReservedInstancesCommand()
      const response = await client.send(command)

      nextToken = response.NextToken

      endpoints.push(...response.ReservedInstances)
    } while (nextToken)
    return endpoints
  }
}
