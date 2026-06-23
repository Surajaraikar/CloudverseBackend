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
  DrsClient,
  ListExtensibleSourceServersCommand,
  ListExtensibleSourceServersRequest,
  StagingSourceServer,
  ListStagingAccountsRequest,
  ListStagingAccountsCommand,
  Account,
} from '@aws-sdk/client-drs'

@Injectable()
export class DrsSourceServerService implements CloudResourceInterface {
  private logger = new Logger(DrsSourceServerService.name)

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
        // List DRS Source Server from AWS (raw data)
        const response = await this.listDRSSource(integration, jobInfoId)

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

  async listDRSSource(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching DRS Source Server with name ${name} and id ${id}`,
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
        const client = new DrsClient({
          region,
          credentials: decryptedCredentials,
        })
        const accounts = await this.listStagingAccount(client)

        for (const account of accounts) {
          const { accountID } = account
          const sources = await this.listSourceFromAWS(client, accountID)
          for (const source of sources) {
            const { arn, hostname } = source
            source['region'] = region
            source['arn'] = arn
            source['Tags'] = await this.clientAccountService.listTagsByArn(
              integration,
              arn,
              region,
            )

            cloudData.push({
              cloudId: arn,
              name: hostname,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: source,
            })
          }
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND amplify.ap-northeast-3.amazonaws.com
          this.logger.error(
            `Job ${jobInfoId} - Error when fetching DRS Source Server with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching DRS Source Server with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching DRS Source Server with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listStagingAccount(client: DrsClient): Promise<Array<Account>> {
    const accounts: Array<Account> = []
    let nextToken: string | undefined = undefined

    do {
      const params: ListStagingAccountsRequest = {
        nextToken,
      }

      const command = new ListStagingAccountsCommand(params)
      const response = await client.send(command)

      nextToken = response.nextToken

      accounts.push(...response.accounts)
    } while (nextToken)
    return accounts
  }

  private async listSourceFromAWS(
    client: DrsClient,
    stagingAccountID: string,
  ): Promise<Array<StagingSourceServer>> {
    const items: Array<StagingSourceServer> = []
    let nextToken: string | undefined = undefined

    do {
      const params: ListExtensibleSourceServersRequest = {
        stagingAccountID,
        nextToken,
      }

      const command = new ListExtensibleSourceServersCommand(params)
      const response = await client.send(command)

      nextToken = response.nextToken

      items.push(...response.items)
    } while (nextToken)
    return items
  }
}
