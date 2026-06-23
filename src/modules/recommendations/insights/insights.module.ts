import { Module } from '@nestjs/common'
import { VmInsightsCpuUsageModule } from './vm-insights/vm-insights-cpu-usage/vm-insights-cpu-usage.module'
import { RecommenderInsightFactory } from '../factories/recommender-insight.factory'
import { InsightsService } from './insights.service'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'
import { VmInsightsCpuUsagePredictionModule } from './vm-insights/vm-insights-cpu-usage-prediction/vm-insights-cpu-usage-prediction.module'
import { JobInfoModule } from '../../job-info/job-info.module'
import { VmInsightsNetworkThroughputModule } from './vm-insights/vm-insights-network-throughput/vm-insights-network-throughput.module'

@Module({
  imports: [
    ZonesModule,
    VmInsightsCpuUsageModule,
    VmInsightsNetworkThroughputModule,
    VmInsightsCpuUsagePredictionModule,
    JobInfoModule,
  ],
  providers: [RecommenderInsightFactory, InsightsService],
  exports: [InsightsService],
})
export class InsightsModule {}
