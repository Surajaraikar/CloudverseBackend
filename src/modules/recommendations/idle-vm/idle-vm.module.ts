import { Module } from '@nestjs/common'
import { IdleVmService } from './idle-vm.service'
import { GcpIdleVmRecommendationService } from './gcp/idle-vm-gcp.service'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'
import { AzureIdleVmRecommendationService } from './azure/idle-vm-azure.service'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [
    IdleVmService,
    GcpIdleVmRecommendationService,
    AzureIdleVmRecommendationService,
  ],
  exports: [IdleVmService],
})
export class IdleVmModule {}
