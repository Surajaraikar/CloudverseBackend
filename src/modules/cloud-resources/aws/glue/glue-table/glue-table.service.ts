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
  GlueClient,
  GetDatabasesCommand,
  GetTablesCommand,
  Table,
  Database,
} from '@aws-sdk/client-glue'

@Injectable()
export class GlueTableService implements CloudResourceInterface {
  private logger = new Logger(GlueTableService.name)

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
        // List Stack from AWS (raw data)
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
      `Job ${jobInfoId} - Fetching Glue Table with name ${name} and id ${id}`,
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
        const awsClient = new GlueClient({
          region,
          credentials: decryptedCredentials,
        })
        const databases = await this.getListDatabaseFromAWS(awsClient)

        for (const db of databases) {
          const tables = await this.getListTableFromAWS(awsClient, db.Name)
          for (const tab of tables) {
            const arn = `arn:aws:glue:${region}:${integration.cloudIdentity}:table/${db.Name}/${tab.Name}`

            tab['region'] = region
            tab['arn'] = arn
            tab['Tags'] = await this.clientAccountService.listTagsByArn(
              integration,
              arn,
              region,
            )

            cloudData.push({
              cloudId: arn,
              name: tab.Name,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: tab,
            })
          }
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching Glue Table with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching Glue Table with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching Glue Table with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListTableFromAWS(
    client: GlueClient,
    databaseName: string,
  ): Promise<Array<Table>> {
    const tables: Array<Table> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new GetTablesCommand({
        DatabaseName: databaseName,
        NextToken: nextToken,
      })
      const response = await client.send(command)

      nextToken = response.NextToken

      tables.push(...response.TableList)
    } while (nextToken)
    return tables
  }

  private async getListDatabaseFromAWS(
    client: GlueClient,
  ): Promise<Array<Database>> {
    const dbs: Array<Database> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new GetDatabasesCommand({ NextToken: nextToken })
      const response = await client.send(command)

      nextToken = response.NextToken

      dbs.push(...response.DatabaseList)
    } while (nextToken)
    return dbs
  }
}
