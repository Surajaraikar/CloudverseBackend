import { Injectable } from '@nestjs/common'
import { CloudProvider } from '@prisma/client'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { VmInsightsCpuUsageGCPService } from './gcp/vm-insights-cpu-usage-gcp.service'
import { RecommenderInsightCreateInterface } from '@common/interfaces/recommender-insight.interface'
import { PrismaService } from '../../../../prisma/prisma.service'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { RecommenderInsightTransform } from '@common/transforms/gcp/recommender-insight.transform'

@Injectable()
export class VmInsightsCpuUsageService implements RecommenderInterface {
  constructor(
    private readonly vmInsightsGcpCpuUsageService: VmInsightsCpuUsageGCPService,
    private readonly prisma: PrismaService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommenderInsightCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.vmInsightsGcpCpuUsageService.fetchAll(
          integration,
        )
        return await RecommenderInsightTransform(
          this.prisma,
          jobInfoId,
          data,
          integration.orgId,
        )
      }
      default:
        // Not supported for provider
        return []
    }
  }
}
