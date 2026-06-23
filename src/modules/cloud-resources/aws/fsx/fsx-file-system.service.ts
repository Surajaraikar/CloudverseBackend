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
  FSxClient,
  DescribeFileSystemsCommand,
  FileSystem,
} from '@aws-sdk/client-fsx'

@Injectable()
export class FSxFileSystemService implements CloudResourceInterface {
  private readonly logger = new Logger(FSxFileSystemService.name)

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
        // List Workspace from AWS (raw data)
        const response = await this.listFileSystems(integration, jobInfoId)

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

  async listFileSystems(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Fsx File System with name ${name} and id ${id}`,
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
        const client = new FSxClient({
          region,
          credentials: decryptedCredentials,
        })
        const fileSystemIds = await this.listFileSystemsFromAWS(client)

        for (const fileSystem of fileSystemIds) {
          cloudData.push({
            cloudId: fileSystem.ResourceARN,
            name: fileSystem.FileSystemId,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            resourceCreatedTime: fileSystem.CreationTime,
            variant: {
              ...fileSystem,
              arn: fileSystem.ResourceARN,
              region,
            },
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          this.logger.warn(
            `Job ${jobInfoId} - Error when fetching File System with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching File System with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching File System with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listFileSystemsFromAWS(
    client: FSxClient,
  ): Promise<Array<FileSystem>> {
    const fileSystemIds: Array<FileSystem> = []
    let nextToken: string | undefined = undefined
    do {
      const command = new DescribeFileSystemsCommand({
        NextToken: nextToken,
      })
      const response = await client.send(command)
      fileSystemIds.push(...response.FileSystems)
      nextToken = response.NextToken
    } while (nextToken)
    return fileSystemIds
  }
}
