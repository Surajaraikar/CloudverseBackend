import { Injectable, Logger } from '@nestjs/common'

import GcpDatasetTransform from '@common/transforms/gcp/bigquery-dataset.transform'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { Integration } from '@modules/integrations/entities/integration.entity'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { GcpDataSetService } from './gcp/gcp.service'

@Injectable()
export class DatasetService implements CloudResourceInterface {
  constructor(private gcpDataSetService: GcpDataSetService) {}
  private logger = new Logger(DatasetService.name)
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const dataset = await this.gcpDataSetService.fetchAll(integration)
        return dataset.map((item) => ({
          jobInfoId,
          ...GcpDatasetTransform(item),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
