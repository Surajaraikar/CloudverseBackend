import { Module } from '@nestjs/common'
import { ZonesModule } from '../../../../cloud-resources/ce/zones/zones.module'
import { VmInsightsCpuUsagePredictionService } from './vm-insights-cpu-usage-prediction.service'
import { VmInsightsCpuUsagePredictionGCPService } from './gcp/vm-insights-cpu-usage-prediction-gcp.service'
import { SecurityModule } from '../../../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [
    VmInsightsCpuUsagePredictionService,
    VmInsightsCpuUsagePredictionGCPService,
  ],
  exports: [VmInsightsCpuUsagePredictionService],
})
export class VmInsightsCpuUsagePredictionModule {}
