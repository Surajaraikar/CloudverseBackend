import { Module } from '@nestjs/common'
import { CostCommonService } from './cost-common.service'
import { CostDailyModule } from '../cost-daily/cost-daily.module'
import { CostMonthlyModule } from '../cost-monthly/cost-monthly.module'
import { CostWeeklyModule } from '../cost-weekly/cost-weekly.module'
import { CostQuarterlyModule } from '../cost-quarterly/cost-quarterly.module'
import { AwsCostDaily14DaysApiService } from './aws/aws-14-days.service'
import { TccCostDailyApiService } from '@modules/cloud-cost/cost-common/tcc/tcc.service'
import { GcpCostDailyApiService } from '@modules/cloud-cost/cost-daily/gcp/gcp.service'
import { HuaweiCostDailyApiService } from '@modules/cloud-cost/cost-daily/huawei/huawei.service'
import { AlcCostDailyApiService } from '@modules/cloud-cost/cost-daily/alc/alc.service'
import { AzureCostDailyApiService } from '@modules/cloud-cost/cost-daily/azure/azure.service'
import { AwsCostDailyApiService } from '@modules/cloud-cost/cost-daily/aws/aws.service'
import { QueueModule } from '../../queue/queue.module'
import { SecurityModule } from '../../security/security.module'
import { AwsCostDailyByTagApiService } from './aws/aws-by-tag.service'
import { CurrencyModule } from '../../currency/currency.module'

@Module({
  imports: [
    CostDailyModule,
    CostMonthlyModule,
    CostWeeklyModule,
    CostQuarterlyModule,
    QueueModule,
    SecurityModule,
    CurrencyModule,
  ],
  providers: [
    CostCommonService,
    AwsCostDailyApiService,
    AwsCostDaily14DaysApiService,
    AzureCostDailyApiService,
    TccCostDailyApiService,
    GcpCostDailyApiService,
    HuaweiCostDailyApiService,
    AlcCostDailyApiService,
    AwsCostDailyByTagApiService,
  ],
  exports: [CostCommonService],
})
export class CostCommonModule {}
