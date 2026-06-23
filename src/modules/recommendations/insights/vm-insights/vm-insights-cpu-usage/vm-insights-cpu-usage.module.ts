import { Module } from '@nestjs/common'
import { VmInsightsCpuUsageService } from './vm-insights-cpu-usage.service'
import { VmInsightsCpuUsageGCPService } from './gcp/vm-insights-cpu-usage-gcp.service'
import { ZonesModule } from '../../../../cloud-resources/ce/zones/zones.module'
import { SecurityModule } from '../../../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [VmInsightsCpuUsageService, VmInsightsCpuUsageGCPService],
  exports: [VmInsightsCpuUsageService],
})
export class VmInsightsCpuUsageModule {}
