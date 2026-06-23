import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { GcpSQLUserService } from './gcp/gcp.service'
import GcpSQLUserTransform from '@common/transforms/gcp/sql-user.transform'

@Injectable()
export class SQLUserService implements CloudResourceInterface {
  private logger = new Logger(SQLUserService.name)
  constructor(private readonly gcpSQLUserService: GcpSQLUserService) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const gcpUser = await this.gcpSQLUserService.fetchAll(integration)
        return gcpUser.map((item) => ({
          ...GcpSQLUserTransform(item),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
