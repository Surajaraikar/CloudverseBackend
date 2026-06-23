import { AzureDatabaseMariaDBService } from './azure/azure.service'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AzureDatabaseMariaDBServerTransform from '@common/transforms/azure/database-mariadb-server.transform'
import { TccDatabaseMariaDBService } from './tcc/tcc.service'
import TccDatabaseMariaDbTransform from '@common/transforms/tcc/database-mariadb.transform'

@Injectable()
export class MariadbService implements CloudResourceInterface {
  constructor(
    private azureDatabaseMariaDBService: AzureDatabaseMariaDBService,
    private tccDatabaseMariaDBService: TccDatabaseMariaDBService,
  ) {}
  private logger = new Logger(MariadbService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AZURE: {
        const azureDatabaseMariaDBs =
          await this.azureDatabaseMariaDBService.fetchAll(integration)
        return azureDatabaseMariaDBs.map((mariaDB) => ({
          jobInfoId,
          ...AzureDatabaseMariaDBServerTransform(mariaDB),
        }))
      }

      case CloudProvider.TCC: {
        const tccDatabaseMariaDBs =
          await this.tccDatabaseMariaDBService.fetchAll(integration)
        return tccDatabaseMariaDBs.map((mariaDB) => ({
          jobInfoId,
          ...TccDatabaseMariaDbTransform(mariaDB),
        }))
      }

      default: {
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
      }
    }
  }
}
