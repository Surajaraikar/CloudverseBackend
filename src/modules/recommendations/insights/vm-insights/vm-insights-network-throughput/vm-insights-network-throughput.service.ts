import { Injectable, Logger } from '@nestjs/common'
import { VmInsightsNetworkThroughputGCPService } from './gcp/vm-insights-network-throughput-gcp.service'
import { PrismaService } from '../../../../prisma/prisma.service'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { RecommenderInsightCreateInterface } from '@common/interfaces/recommender-insight.interface'
import { CloudProvider } from '@prisma/client'
import { RecommenderInsightTransform } from '@common/transforms/gcp/recommender-insight.transform'

@Injectable()
export class VmInsightsNetworkThroughputService
  implements RecommenderInterface
{
  private readonly logger = new Logger(VmInsightsNetworkThroughputService.name)
  constructor(
    private readonly vmInsightsGcpNetworkThroughputService: VmInsightsNetworkThroughputGCPService,
    private readonly prisma: PrismaService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommenderInsightCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.vmInsightsGcpNetworkThroughputService.fetchAll(
          integration,
        )
        return await RecommenderInsightTransform(
          this.prisma,
          jobInfoId,
          data,
          integration.orgId,
        )
      }
      default: {
        this.logger.warn(
          `VM insight network not supported for provider ${provider}`,
        )
        return []
      }
    }
  }
}
