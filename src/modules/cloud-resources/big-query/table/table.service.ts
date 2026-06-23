import GcpBigQueryTableTransform from '@common/transforms/gcp/bigquery-table.transform'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import { GcpBigQueryTableService } from './gcp/gcp.service'

@Injectable()
export class BigQueryTableService implements CloudResourceInterface {
  constructor(private gcpBigQueryTableService: GcpBigQueryTableService) {}
  private logger = new Logger(BigQueryTableService.name)
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const table = await this.gcpBigQueryTableService.fetchAll(integration)
        return table.map((item) => ({
          jobInfoId,
          ...GcpBigQueryTableTransform(item),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
