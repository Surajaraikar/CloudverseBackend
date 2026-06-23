import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { GcpPubSubService } from './gcp/gcp.service'
import GcpPubSubTransform from '@common/transforms/gcp/pubsub.transform'

@Injectable()
export class PubSubService implements CloudResourceInterface {
  private logger = new Logger(PubSubService.name)
  constructor(private readonly gcpPubSubService: GcpPubSubService) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const gcpDB = await this.gcpPubSubService.fetchAll(integration)
        return gcpDB.map((item) => ({
          ...GcpPubSubTransform(item),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
