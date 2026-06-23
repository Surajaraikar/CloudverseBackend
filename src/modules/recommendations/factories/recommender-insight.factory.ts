import { Injectable, Logger } from '@nestjs/common'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { GCPRecommenderInsights } from '@common/constants/recommenders.constant'
import { VmInsightsCpuUsageService } from '../insights/vm-insights/vm-insights-cpu-usage/vm-insights-cpu-usage.service'
import { VmInsightsNetworkThroughputService } from '../insights/vm-insights/vm-insights-network-throughput/vm-insights-network-throughput.service'
import { ISyncFactory } from '../../base/sync-factory.interface'

@Injectable()
export class RecommenderInsightFactory implements ISyncFactory {
  private logger = new Logger(RecommenderInsightFactory.name)

  constructor(
    private readonly vmInsightsCpuUsageService: VmInsightsCpuUsageService,
    private readonly vmInsightsNetworkThroughputService: VmInsightsNetworkThroughputService,
  ) {}

  getCloudService(name: string): RecommenderInterface {
    this.logger.log(`Insight Type: ${name}`)
    switch (name) {
      case GCPRecommenderInsights.GCPRecommenderVMInsights.CPU_USAGE:
        return this.vmInsightsCpuUsageService
      case GCPRecommenderInsights.GCPRecommenderVMInsights.NETWORK_THROUGHPUT:
        return this.vmInsightsNetworkThroughputService
      default:
        this.logger.debug(`Service ${name} not found!`)
        return null
    }
  }
}
