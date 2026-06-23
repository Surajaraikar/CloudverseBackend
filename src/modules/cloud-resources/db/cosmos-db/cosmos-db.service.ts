import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import AzureDatabaseCosmosDBTransform from '@common/transforms/azure/database-cosmos-db.transform'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Injectable, Logger } from '@nestjs/common'
import { AzureDBCosmosDBService } from './azure/azure.service'

@Injectable()
export class CosmosDbService implements CloudResourceInterface {
  constructor(private azureDBCosmosDBService: AzureDBCosmosDBService) {}
  private logger = new Logger(CosmosDbService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AZURE: {
        const azureCosmosDBs = await this.azureDBCosmosDBService.fetchAll(
          integration,
        )
        return azureCosmosDBs.map((cosmosDBAccount) => ({
          jobInfoId,
          ...AzureDatabaseCosmosDBTransform(cosmosDBAccount),
        }))
      }
      default: {
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
      }
    }
  }
}
