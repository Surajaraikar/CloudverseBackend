import { Injectable, Logger } from '@nestjs/common'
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
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  EMRClient,
  ListClustersCommand,
  ClusterSummary,
  DescribeClusterCommand,
} from '@aws-sdk/client-emr'

@Injectable()
export class AwsEmrService implements CloudResourceInterface {
  private logger = new Logger(AwsEmrService.name)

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
        // AWS Elastic MapReduce from AWS (raw data)
        const response = await this.listEmr(integration, jobInfoId)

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

  async listEmr(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching AWS Elastic Reduce Module with name ${name} and id ${id}`,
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
        const client = new EMRClient({
          region,
          credentials: decryptedCredentials,
        })
        const emrs = await this.listEmrFromAWS(client)

        for (const emr of emrs) {
          const { Id } = emr
          emr['region'] = region

          const input = {
            ClusterId: Id, // required
          }
          const command = new DescribeClusterCommand(input)
          const response = await client.send(command)

          const { Cluster } = response || {}
          const { Name, ClusterArn } = Cluster
          const data = {
            cloudId: ClusterArn,
            name: Name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: emr,
          }
          cloudData.push(data)
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Aws Elastic MapReduce with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Aws Elastic MapReduce with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listEmrFromAWS(
    client: EMRClient,
  ): Promise<Array<ClusterSummary>> {
    const clusters: Array<ClusterSummary> = []
    let maker: string = null

    do {
      const command = new ListClustersCommand({})
      const response = await client.send(command)
      const { Marker, Clusters } = response
      clusters.push(...Clusters)
      maker = Marker
    } while (maker)
    return clusters
  }
}
