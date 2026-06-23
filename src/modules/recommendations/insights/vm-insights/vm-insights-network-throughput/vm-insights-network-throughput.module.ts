import { Module } from '@nestjs/common'
import { VmInsightsNetworkThroughputService } from './vm-insights-network-throughput.service'
import { VmInsightsNetworkThroughputGCPService } from './gcp/vm-insights-network-throughput-gcp.service'
import { ZonesModule } from '../../../../cloud-resources/ce/zones/zones.module'
import { SecurityModule } from '../../../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [
    VmInsightsNetworkThroughputService,
    VmInsightsNetworkThroughputGCPService,
  ],
  exports: [VmInsightsNetworkThroughputService],
})
export class VmInsightsNetworkThroughputModule {}
