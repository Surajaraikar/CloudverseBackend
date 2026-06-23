import { Module } from '@nestjs/common'
import { SecurityModule } from '../../security/security.module'
import { AzurePurchasePlanningVmRecommendationService } from './azure/purchase-planning-azure.service'
import { PurchasePlanningService } from './purchase-planning.service'

@Module({
  imports: [SecurityModule],
  providers: [
    PurchasePlanningService,
    AzurePurchasePlanningVmRecommendationService,
  ],
  exports: [PurchasePlanningService],
})
export class PurchasePlanningModule {}
