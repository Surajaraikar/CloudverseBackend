import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AzureTableStorageService } from './azure/azure.service'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AzureStorageTableTransform from '@common/transforms/azure/storage-table.transform'

@Injectable()
export class TableStorageService implements CloudResourceInterface {
  constructor(
    private readonly azureTableStorageService: AzureTableStorageService,
  ) {}

  private logger = new Logger(TableStorageService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const azureTables = await this.azureTableStorageService.fetchAll(
          integration,
        )

        return azureTables.map((item: any) => ({
          jobInfoId,
          ...AzureStorageTableTransform(item),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
