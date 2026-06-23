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
  AmplifyClient,
  App,
  ListAppsCommand,
  ListAppsCommandInput,
} from '@aws-sdk/client-amplify'

@Injectable()
export class AmplifyAppService implements CloudResourceInterface {
  private logger = new Logger(AmplifyAppService.name)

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
        // List Amplify App from AWS (raw data)
        const response = await this.listAmplifyApps(integration, jobInfoId)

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

  async listAmplifyApps(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Amplify App with name ${name} and id ${id}`,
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
        const apps = await this.listAppsFromAWS(client)

        for (const app of apps) {
          app['region'] = region
          app['arn'] = app.appArn
          app['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            app.appArn,
            region,
          )

          cloudData.push({
            cloudId: app.appArn,
            name: app.name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: app,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND amplify.ap-northeast-3.amazonaws.com
          this.logger.error(
            `Job ${jobInfoId} - Error when fetching Amplify App with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Amplify App with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Amplify App with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  async listAppsFromAWS(client: AmplifyClient): Promise<Array<App>> {
    const apps: Array<App> = []
    let nextToken: string | undefined = undefined

    do {
      const params: ListAppsCommandInput = {
        nextToken,
      }

      const command = new ListAppsCommand(params)
      const response = await client.send(command)

      nextToken = response.nextToken

      apps.push(...response.apps)
    } while (nextToken)
    return apps
  }
}
