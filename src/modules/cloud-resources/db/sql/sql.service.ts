import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import AzureDBSQLDatabaseServerTransform from '@common/transforms/azure/database-sql-server.transform'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AzureDatabaseSQLService } from './azure/azure.service'

@Injectable()
export class SqlService implements CloudResourceInterface {
  constructor(
    private readonly azureDatabaseSQLService: AzureDatabaseSQLService,
  ) {}

  private logger = new Logger(SqlService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const azureSQLDatabases = await this.azureDatabaseSQLService.fetchAll(
          integration,
        )

        return azureSQLDatabases.map((sqlDatabase: any) => ({
          jobInfoId,
          ...AzureDBSQLDatabaseServerTransform(sqlDatabase),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
