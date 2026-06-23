import { Module } from '@nestjs/common'
import { CostMonthlyService } from './cost-monthly.service'
import { CostMonthlyResolver } from './cost-monthly.resolver'
import { GcpCostMonthlyService } from './gcp/gcp.service'
import { DoCostMonthlyService } from './do/do.service'
import { AzureCostMonthlyService } from './azure/azure.service'
import { AlcCostMonthlyApiService } from './alc/alc.service'
import { HuaweiCostMonthlyApiService } from './huawei/huawei.service'
import { SecurityModule } from '../../security/security.module'
import { CostBillingModule } from '../cost-billing/cost-billing.module'

@Module({
  imports: [SecurityModule, CostBillingModule],
  providers: [
    CostMonthlyResolver,
    CostMonthlyService,
    DoCostMonthlyService,
    GcpCostMonthlyService,
    AzureCostMonthlyService,
    AlcCostMonthlyApiService,
    HuaweiCostMonthlyApiService,
  ],
  exports: [CostMonthlyService],
})
export class CostMonthlyModule {}
