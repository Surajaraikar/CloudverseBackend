import { AzureBlobServiceStorageService } from './azure/azure.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Injectable, Logger } from '@nestjs/common'
import AzureBlobServiceStorageTransform from '@common/transforms/azure/storage-blob-service.transform'

@Injectable()
export class BlobServiceStorageService implements CloudResourceInterface {
  constructor(
    private readonly azureBlobServiceStorageService: AzureBlobServiceStorageService,
  ) {}

  private logger = new Logger(BlobServiceStorageService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const azureBlobServices =
          await this.azureBlobServiceStorageService.fetchAll(integration)
        return azureBlobServices.map((item: any) => ({
          jobInfoId,
          ...AzureBlobServiceStorageTransform(item),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
