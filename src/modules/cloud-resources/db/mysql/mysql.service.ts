import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import AzureDatabaseMySQLServerTransform from '@common/transforms/azure/database-mysql-server.transform'
import { AzureDatabaseMySQLService } from './azure/azure.service'
import { TccDatabaseMySqlDbService } from './tcc/tcc.service'
import TccDatabaseMySqlDbTransform from '@common/transforms/tcc/database-mysqldb.transform'

@Injectable()
export class MysqlService implements CloudResourceInterface {
  constructor(
    private azureDatabaseMySQLService: AzureDatabaseMySQLService,
    private tccDatabaseMySqlDbService: TccDatabaseMySqlDbService,
  ) {}
  private logger = new Logger(MysqlService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AZURE: {
        const azureDatabaseMySQLs =
          await this.azureDatabaseMySQLService.fetchAll(integration)
        return azureDatabaseMySQLs.map((mySQL) => ({
          jobInfoId,
          ...AzureDatabaseMySQLServerTransform(mySQL),
        }))
      }
      case CloudProvider.TCC: {
        const tccDatabaseMySQLs = await this.tccDatabaseMySqlDbService.fetchAll(
          integration,
        )
        return tccDatabaseMySQLs.map((mySQL) => ({
          jobInfoId,
          ...TccDatabaseMySqlDbTransform(mySQL),
        }))
      }

      default: {
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
      }
    }
  }
}
