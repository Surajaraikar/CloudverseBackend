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
  Account,
  OrganizationsClient,
  ListAccountsCommand,
} from '@aws-sdk/client-organizations'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class OrganizationsAccountService implements CloudResourceInterface {
  private logger = new Logger(OrganizationsAccountService.name)

  constructor(
    private readonly clientAccountService: ClientAccountService,
    private readonly securityService: SecurityService,
  ) {}

  // Note: Organization Heirarchy:
  // - Roots
  // -- Organization Units
  // --- Accounts
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        // List Organizations Account from AWS (raw data)
        const response = await this.getListOrganizationAccount(
          integration,
          jobInfoId,
        )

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

  async getListOrganizationAccount(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Organizations Account with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const region = AwsRegionsEnum.VIRGINIA
    try {
      const organizationsClient = new OrganizationsClient({
        region,
        credentials: decryptedCredentials,
      })
      const accounts = await this.getListOrganizationAccountFromAWS(
        organizationsClient,
      )

      for (const acc of accounts) {
        acc['region'] = region
        acc['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          acc.Arn,
          region,
        )

        cloudData.push({
          cloudId: acc.Arn,
          name: acc.Name,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: region,
          jobInfoId,
          variant: acc,
        })
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Organizations Account with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Organizations Account with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListOrganizationAccountFromAWS(
    organizationsClient: OrganizationsClient,
  ): Promise<Array<Account>> {
    const accountList: Array<Account> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListAccountsCommand({
        NextToken: nextToken,
      })
      const response = await organizationsClient.send(command)

      nextToken = response.NextToken

      accountList.push(...response.Accounts)
    } while (nextToken)
    return accountList
  }
}
