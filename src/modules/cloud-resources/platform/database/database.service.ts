import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import DoDatabaseTransform from '@common/transforms/do/db-database.transform'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { DoDatabaseService } from './do/do.service'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'

@Injectable()
export class DatabaseService implements CloudResourceInterface {
  private logger = new Logger(DatabaseService.name)
  constructor(private readonly doDatabaseService: DoDatabaseService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.DO: {
        const Databases = await this.doDatabaseService.fetchAll(integration)

        return Databases.map((Database) => ({
          ...DoDatabaseTransform(Database),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
