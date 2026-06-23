import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { AzureStorageDataShareService } from './azure/azure.service'
import AzureStorageDataShareTransform from '@common/transforms/azure/storage-data-share.transform'

@Injectable()
export class DataShareService implements CloudResourceInterface {
  constructor(
    private readonly azureStorageDataShareService: AzureStorageDataShareService,
  ) {}

  private logger = new Logger(DataShareService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AZURE: {
        const azureDataShares =
          await this.azureStorageDataShareService.fetchAll(integration)

        return azureDataShares.map((dataShare: any) => ({
          jobInfoId,
          ...AzureStorageDataShareTransform(dataShare),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
