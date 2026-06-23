import { Module } from '@nestjs/common'
import { JobInfoModule } from '../job-info/job-info.module'
import { QueueModule } from '../queue/queue.module'
import { CloudCostResolver } from './cloud-cost.resolver'
import { CloudCostService } from './cloud-cost.service'
import { CostCommonModule } from './cost-common/cost-common.module'
import { CostDailyModule } from './cost-daily/cost-daily.module'
import { CostMonthlyModule } from './cost-monthly/cost-monthly.module'
import { CostQuarterlyModule } from './cost-quarterly/cost-quarterly.module'
import { CostWeeklyModule } from './cost-weekly/cost-weekly.module'
import { CostRouting } from './factories/cost-routing.factory'
import { SecurityModule } from '@modules/security/security.module'
import { CostBillingModule } from './cost-billing/cost-billing.module'
import { CostPredictionModule } from '../cost-prediction/cost-prediction.module'
import { SharedModule } from '@modules/shared/shared.module'
import { CurrencyModule } from '../currency/currency.module'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { CreditDiscountModule } from './credit-discount/credit-discount.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { CloudCostUtils } from './cloud-cost.utils'
import { HelperService } from '@modules/helper/helper.service'
import { SnapshotProductService } from '@modules/snapshot-product/snapshot-product.service'
import { CostServiceModule } from './cost-service/cost-service.module'
import { TagModule } from '@modules/tag/tag.module'
import { CostAndUsageModule } from '@modules/cost-and-usage/cost-and-usage.module'
import { AwsCostAndUsageService } from '@modules/cost-and-usage/aws/aws-cur.service'
import { RecommendationsModule } from '@modules/recommendations/recommendations.module'
import { CurrencyService } from '@modules/currency/currency.service'

@Module({
  imports: [
    JobInfoModule,
    CostCommonModule,
    CostDailyModule,
    CostMonthlyModule,
    CostWeeklyModule,
    QueueModule,
    CostQuarterlyModule,
    SecurityModule,
    CurrencyModule,
    CostBillingModule,
    CostServiceModule,
    CostPredictionModule,
    SharedModule,
    CreditDiscountModule,
    RedisCacheModule,
    TagModule,
    CostAndUsageModule,
    RecommendationsModule,
  ],
  providers: [
    CloudCostResolver,
    CloudCostService,
    CloudAuthAwsService,
    CostRouting,
    HelperService,
    CloudCostUtils,
    SnapshotProductService,
    AwsCostAndUsageService,
    CurrencyService,
  ],
  exports: [CloudCostService],
})
export class CloudCostModule {}
