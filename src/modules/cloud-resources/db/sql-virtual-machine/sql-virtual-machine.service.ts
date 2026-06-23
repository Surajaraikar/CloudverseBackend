import { AzureDBSQLVirtualMachineService } from './azure/azure.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AzureDBSQLVirtualMachineTransform from '@common/transforms/azure/database-sql-virtual-machine.transform'

@Injectable()
export class SqlVirtualMachineService implements CloudResourceInterface {
  constructor(
    private readonly azureDBSQLVirtualMachineService: AzureDBSQLVirtualMachineService,
  ) {}

  private logger = new Logger(SqlVirtualMachineService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const azureSQLVMs = await this.azureDBSQLVirtualMachineService.fetchAll(
          integration,
        )

        return azureSQLVMs.map((sqlVMs) => ({
          jobInfoId,
          ...AzureDBSQLVirtualMachineTransform(sqlVMs),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
