import { Module } from '@nestjs/common'
import { RecommendationsService } from './recommendations.service'
import { RecommendationsResolver } from './recommendations.resolver'
import { IdleVmModule } from './idle-vm/idle-vm.module'
import { RightSizingVmModule } from './rightsizing-vm/rightsizing-vm.module'
import { JobInfoModule } from '../job-info/job-info.module'
import { RecommendationFactory } from './factories/recommendation.factory'
import { IdlePdModule } from './idle-pd/idle-pd.module'
import { IdleImageModule } from './idle-image/idle-image.module'
import { IdleIpAddressModule } from './idle-ip-address/idle-ip-address.module'
import { InsightsModule } from './insights/insights.module'
import { PurchasePlanningModule } from './purchase-planning/purchase-planning.module'
import { DismissRecommendationModule } from './dismiss/dismiss.module'
import { StatisticModule } from '../statistic/statistic.module'
import { AdvisorCheckModule } from '@modules/recommendations/advisor-check/advisor-check.module'
import { ImplementRecommendationModule } from './implement/implement.module'
import { RecommendationController } from './recommendations.controller'
import { DataFilterModule } from '../data-filter/data-filter.module'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'
import { CurrencyModule } from '../currency/currency.module'
import { RecommendationNotificationModule } from './recommendation-notification/recommendation-notification.module'

@Module({
  providers: [
    RecommendationsResolver,
    RecommendationsService,
    RecommendationFactory,
  ],
  controllers: [RecommendationController],
  imports: [
    IdleVmModule,
    RightSizingVmModule,
    JobInfoModule,
    IdlePdModule,
    IdleImageModule,
    IdleIpAddressModule,
    InsightsModule,
    PurchasePlanningModule,
    DismissRecommendationModule,
    ImplementRecommendationModule,
    StatisticModule,
    AdvisorCheckModule,
    DataFilterModule,
    RedisCacheModule,
    CurrencyModule,
    RecommendationNotificationModule,
  ],
  exports: [RecommendationsService, RecommendationNotificationModule],
})
export class RecommendationsModule {}
