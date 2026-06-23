import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AzureDBSQLManageInstanceService } from './azure/azure.service'
import AzureDBSQLManagedInstanceTransform from '@common/transforms/azure/database-sql-manage-instance.transform'

@Injectable()
export class SqlManageInstanceService implements CloudResourceInterface {
  constructor(
    private readonly azureDBSQLManageInstanceService: AzureDBSQLManageInstanceService,
  ) {}

  private logger = new Logger(SqlManageInstanceService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const azureSQLManageInstances =
          await this.azureDBSQLManageInstanceService.fetchAll(integration)

        return azureSQLManageInstances.map((sqlManageInstance: any) => ({
          jobInfoId,
          ...AzureDBSQLManagedInstanceTransform(sqlManageInstance),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
