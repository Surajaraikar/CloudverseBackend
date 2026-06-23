import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { GcpBackendService } from './gcp/gcp.service'
import GcpBackendTransform from '@common/transforms/gcp/backend.transform'

@Injectable()
export class BackendService implements CloudResourceInterface {
  private logger = new Logger(BackendService.name)
  constructor(private readonly gcpBackendService: GcpBackendService) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const gcpDB = await this.gcpBackendService.fetchAll(integration)
        return gcpDB.map((item) => ({
          ...GcpBackendTransform(item),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
