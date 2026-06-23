import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import DoDatabaseClusterTransform from '@common/transforms/do/db-cluster.transform'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { DoDatabaseClusterService } from './do/do.service'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'

@Injectable()
export class DatabaseClusterService implements CloudResourceInterface {
  private logger = new Logger(DatabaseClusterService.name)
  constructor(
    private readonly doDatabaseClusterService: DoDatabaseClusterService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.DO: {
        const databaseClusters = await this.doDatabaseClusterService.fetchAll(
          integration,
        )

        return databaseClusters.map((databaseCluster) => ({
          ...DoDatabaseClusterTransform(databaseCluster),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
