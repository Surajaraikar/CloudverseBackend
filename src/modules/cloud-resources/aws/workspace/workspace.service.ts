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
  WorkSpacesClient,
  DescribeWorkspacesCommand,
  Workspace,
} from '@aws-sdk/client-workspaces'

@Injectable()
export class WorkspaceService implements CloudResourceInterface {
  private logger = new Logger(WorkspaceService.name)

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
        const response = await this.listWorkspaces(integration, jobInfoId)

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

  async listWorkspaces(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Workspace with name ${name} and id ${id}`,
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
        const client = new WorkSpacesClient({
          region,
          credentials: decryptedCredentials,
        })
        const workspaces = await this.listWorkspaceFromAWS(client)

        for (const workspace of workspaces) {
          const arn = `arn:aws:workspaces:${region}:${cloudIdentity}:workspace/${workspace.WorkspaceId}`

          workspace['region'] = region
          workspace['arn'] = arn
          workspace['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            arn,
            region,
          )

          cloudData.push({
            cloudId: arn,
            name: workspace.WorkspaceId,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: workspace,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          this.logger.warn(
            `Job ${jobInfoId} - Error when fetching Workspace with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Workspace with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Workspace with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listWorkspaceFromAWS(
    client: WorkSpacesClient,
  ): Promise<Array<Workspace>> {
    const workspaces: Array<Workspace> = []
    let nextToken: string | undefined = undefined

    do {
      const params = {
        NextToken: nextToken,
      }

      const command = new DescribeWorkspacesCommand(params)
      const response = await client.send(command)

      nextToken = response.NextToken

      workspaces.push(...response.Workspaces)
    } while (nextToken)
    return workspaces
  }
}
