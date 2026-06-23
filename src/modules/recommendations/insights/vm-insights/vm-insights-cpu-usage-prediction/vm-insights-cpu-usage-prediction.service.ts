import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@prisma/client'
import { RecommenderInterface } from '../../../../../common/interfaces/recommender.interface'
import { VmInsightsCpuUsagePredictionGCPService } from './gcp/vm-insights-cpu-usage-prediction-gcp.service'
import { RecommenderInsightCreateInterface } from '../../../../../common/interfaces/recommender-insight.interface'

@Injectable()
export class VmInsightsCpuUsagePredictionService
  implements RecommenderInterface
{
  private readonly logger = new Logger(VmInsightsCpuUsagePredictionService.name)
  constructor(
    private readonly vmInsightsCpuUsagePredictionGCPService: VmInsightsCpuUsagePredictionGCPService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration,
  ): Promise<RecommenderInsightCreateInterface[]> {
    // TODO: implement
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const data = await this.vmInsightsCpuUsagePredictionGCPService.fetchAll(
          integration,
        )

        // Transform data before return
        return []
      }
      default: {
        this.logger.warn(`VM insight not supported for provider ${provider}`)
        return []
      }
    }
  }
}
