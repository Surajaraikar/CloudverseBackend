import { Module } from '@nestjs/common'
import { CostPredictionService } from './cost-prediction.service'
import { SecurityModule } from '../security/security.module'
import { CostPredictionResolver } from './cost-prediction.resolver'
import { CostBillingModule } from '../cloud-cost/cost-billing/cost-billing.module'

@Module({
  imports: [SecurityModule, CostBillingModule],
  providers: [CostPredictionResolver, CostPredictionService],
  exports: [CostPredictionService],
})
export class CostPredictionModule {}
