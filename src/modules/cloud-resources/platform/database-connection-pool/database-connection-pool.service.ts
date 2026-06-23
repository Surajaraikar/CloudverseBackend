import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import DoDatabaseConnectionPoolTransform from '@common/transforms/do/db-connection-pool.transform'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { DoDatabaseConnectionPoolService } from './do/do.service'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'

@Injectable()
export class DatabaseConnectionPoolService implements CloudResourceInterface {
  private logger = new Logger(DatabaseConnectionPoolService.name)
  constructor(
    private readonly doDatabaseConnectionPoolService: DoDatabaseConnectionPoolService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.DO: {
        const pools = await this.doDatabaseConnectionPoolService.fetchAll(
          integration,
        )

        return pools.map((item) => ({
          ...DoDatabaseConnectionPoolTransform(item),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
