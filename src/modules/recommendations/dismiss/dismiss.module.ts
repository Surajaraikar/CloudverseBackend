import { Module } from '@nestjs/common'
import { AzureDismissRecommendationService } from './azure/dismiss-recommendation-azure.service'
import { DismissRecommendationService } from './dismiss.service'
import { GcpDismissRecommendationService } from './gcp/dismiss-recommendation-gcp.service'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [
    DismissRecommendationService,
    AzureDismissRecommendationService,
    GcpDismissRecommendationService,
  ],
  exports: [DismissRecommendationService],
})
export class DismissRecommendationModule {}
