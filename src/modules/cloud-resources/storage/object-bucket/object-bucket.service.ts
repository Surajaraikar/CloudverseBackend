import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import { GcpObjectBucketService } from './gcp/gcp.service'
import GcpObjectBucketTransform from '@common/transforms/gcp/bucket-object.transform'

@Injectable()
export class ObjectBucketService implements CloudResourceInterface {
  constructor(
    private readonly gcpObjectBucketService: GcpObjectBucketService,
  ) {}

  private logger = new Logger(ObjectBucketService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const gcpBuckets = await this.gcpObjectBucketService.fetchAll(
          integration,
        )
        return gcpBuckets.map((item) => ({
          jobInfoId,
          ...GcpObjectBucketTransform(item),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
