import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { AzureDatabasePostgreSQLService } from './azure/azure.service'
import AzureDatabasePostgreSQLServerTransform from '@common/transforms/azure/database-postgresql-server.transform'

@Injectable()
export class PostgreSQLService implements CloudResourceInterface {
  constructor(
    private azureDatabasePostgreSQLService: AzureDatabasePostgreSQLService,
  ) {}
  private logger = new Logger(PostgreSQLService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AZURE: {
        const azureDatabasePostgreSQLs =
          await this.azureDatabasePostgreSQLService.fetchAll(integration)
        return azureDatabasePostgreSQLs.map((postgreSQL) => ({
          jobInfoId,
          ...AzureDatabasePostgreSQLServerTransform(postgreSQL),
        }))
      }
      default: {
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
      }
    }
  }
}
