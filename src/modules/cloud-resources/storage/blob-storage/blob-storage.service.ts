import { AzureBlobStorageService } from './azure/azure.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Injectable, Logger } from '@nestjs/common'
import AzureBlobStorageTransform from '@common/transforms/azure/storage-blob.transform'

@Injectable()
export class BlobStorageService implements CloudResourceInterface {
  constructor(
    private readonly azureBlobStorageService: AzureBlobStorageService,
  ) {}

  private logger = new Logger(BlobStorageService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const azureBlobContainers = await this.azureBlobStorageService.fetchAll(
          integration,
        )
        return azureBlobContainers.map((item: any) => ({
          jobInfoId,
          ...AzureBlobStorageTransform(item),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
