import { Module } from '@nestjs/common'
import { IdlePdService } from './idle-pd.service'
import { GcpIdlePdRecommendationService } from './gcp/idle-pd-gcp.service'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'
import { AzureIdleDiskRecommendationService } from './azure/idle-disk-azure.service'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [
    IdlePdService,
    GcpIdlePdRecommendationService,
    AzureIdleDiskRecommendationService,
  ],
  exports: [IdlePdService],
})
export class IdlePdModule {}
