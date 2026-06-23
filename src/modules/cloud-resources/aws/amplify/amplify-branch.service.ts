import { Injectable, Logger } from '@nestjs/common'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { AmplifyAppService } from '@modules/cloud-resources/aws/amplify/amplify-app.service'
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
  AmplifyClient,
  Branch,
  ListBranchesRequest,
  ListBranchesCommand,
} from '@aws-sdk/client-amplify'

@Injectable()
export class AmplifyBranchService implements CloudResourceInterface {
  private logger = new Logger(AmplifyBranchService.name)

  constructor(
    private readonly clientAccountService: ClientAccountService,
    private readonly securityService: SecurityService,
    private readonly amplifyAppService: AmplifyAppService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        // List Amplify Branch from AWS (raw data)
        const response = await this.listAmplifyBranch(integration, jobInfoId)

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

  async listAmplifyBranch(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Amplify Branch with name ${name} and id ${id}`,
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
        const client = new AmplifyClient({
          region,
          credentials: decryptedCredentials,
        })

        const apps = await this.amplifyAppService.listAppsFromAWS(client)

        for (const app of apps) {
          const { appId } = app
          const branches = await this.listBranchFromAWS(client, appId)

          for (const branch of branches) {
            const { branchArn, branchName } = branch
            branch['region'] = region
            branch['arn'] = branchArn
            branch['Tags'] = await this.clientAccountService.listTagsByArn(
              integration,
              branchArn,
              region,
            )

            cloudData.push({
              cloudId: branchArn,
              name: branchName,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: branch,
            })
          }
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Amplify Branch with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Amplify Branch with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listBranchFromAWS(
    client: AmplifyClient,
    appId: string,
  ): Promise<Array<Branch>> {
    const apps: Array<Branch> = []
    let nextToken: string | undefined = undefined

    do {
      const params: ListBranchesRequest = {
        appId,
        nextToken,
      }

      const command = new ListBranchesCommand(params)
      const response = await client.send(command)

      nextToken = response.nextToken

      apps.push(...response.branches)
    } while (nextToken)
    return apps
  }
}
