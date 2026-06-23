import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'

import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import GcpSQLDatabaseTransform from '@common/transforms/gcp/sql-database.transform'
import { GcpSQLDatabaseService } from './gcp/gcp.service'

@Injectable()
export class SQLDatabaseService implements CloudResourceInterface {
  private logger = new Logger(SQLDatabaseService.name)
  constructor(private readonly gcpSQLDatabaseService: GcpSQLDatabaseService) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const gcpDB = await this.gcpSQLDatabaseService.fetchAll(integration)
        return gcpDB.map((item) => ({
          ...GcpSQLDatabaseTransform(item),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
