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
  DatabaseMigrationServiceClient,
  ReplicationSubnetGroup,
  DescribeReplicationSubnetGroupsCommand,
} from '@aws-sdk/client-database-migration-service'

@Injectable()
export class DMSReplicationSubnetGroupService
  implements CloudResourceInterface
{
  private logger = new Logger(DMSReplicationSubnetGroupService.name)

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
        // List resources from AWS (raw data)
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
      `Job ${jobInfoId} - Fetching DMS Replication Subnet Group with name ${name} and id ${id}`,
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
        const awsClient = new DatabaseMigrationServiceClient({
          region,
          credentials: decryptedCredentials,
        })
        const resources = await this.getListResourceFromAWS(awsClient)

        for (const rc of resources) {
          const arn = `arn:aws:dms:${region}:${integration.cloudIdentity}:subgrp/${rc.ReplicationSubnetGroupIdentifier}`

          rc['region'] = region
          rc['arn'] = arn
          rc['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            arn,
            region,
          )

          cloudData.push({
            cloudId: arn,
            name: rc.ReplicationSubnetGroupIdentifier,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: rc,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching DMS Replication Subnet Group with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching DMS Replication Subnet Group with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching DMS Replication Subnet Group with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListResourceFromAWS(
    client: DatabaseMigrationServiceClient,
  ): Promise<Array<ReplicationSubnetGroup>> {
    const resources: Array<ReplicationSubnetGroup> = []
    let marker: string | undefined = undefined

    do {
      const command = new DescribeReplicationSubnetGroupsCommand({
        Marker: marker,
      })
      const response = await client.send(command)

      marker = response.Marker

      resources.push(...response.ReplicationSubnetGroups)
    } while (marker)
    return resources
  }
}
