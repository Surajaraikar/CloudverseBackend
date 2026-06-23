import { Module } from '@nestjs/common'
import { InstanceTypeService } from './instance-type/instance-type.service'
import { SystemController } from './system.controller'
import { SystemService } from './system.service'
import { CloudResourcesModule } from '../cloud-resources/cloud-resources.module'
import { CloudCostModule } from '@modules/cloud-cost/cloud-cost.module'
import { CostPredictionModule } from '../cost-prediction/cost-prediction.module'
import { SnapshotResourceModule } from '../snapshot-resource/snapshot-resource.module'
import { ReservedInstanceTypeService } from './reserved-instance-type/reserved-instance-type.service'
import { CommonServiceMappingModule } from '../common-service-mapping/common-service-mapping.module'
import { CostDailyModule } from '../cloud-cost/cost-daily/cost-daily.module'
import { TaggingModule } from '../data-mapping/tagging/tagging.module'
import { ServicePricingModule } from './service-pricing/service-pricing.module'
import { ResourceMetricsModule } from '@modules/resource-metrics/resource-metrics.module'
import { ThresholdObservationModule } from '@modules/custom-recommendations/threshold-observation/threshold-observation.module'
import { CustomRecommendationGenerationModule } from '@modules/custom-recommendation-generation/custom-recommendation-generation.module'
import { SnapshotRecommendationModule } from '@modules/snapshot-recommendation/snapshot-recommendation.module'
import { SnapshotCommonServiceModule } from '@modules/snapshot-common-service/snapshot-common-service.module'
import { CurrencyModule } from '../currency/currency.module'
import { ProductMappingModule } from '../product-mapping/product-mapping.module'
import { CreditAllocationModule } from '../credit-allocation/credit-allocation.module'
import { CommonCostAllocationModule } from '../financial-management/common-cost-allocation/common-cost-allocation.module'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'
import { CloudwatchModule } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch.module'
import { SnapshotResourceService } from '@modules/snapshot-resource/snapshot-resource.service'
import { CloudAuthModule } from '@modules/cloud-auth/cloud-auth.module'
import { CostAndUsageModule } from '@modules/cost-and-usage/cost-and-usage.module'
import { DataWarehouseModule } from '@modules/data-warehouse/data-warehouse.module'
import { DataFilterModule } from '../data-filter/data-filter.module'
import { SkuAnalysisService } from '@modules/sku-analysis/sku-analysis.service'
import { HelperService } from '@modules/helper/helper.service'
import { CostServiceModule } from '../cloud-cost/cost-service/cost-service.module'
import { CurrencyService } from '@modules/currency/currency.service'
import { RecommendationValidator } from './recommendation-validator/service'
import { UsageServiceLevelService } from '@modules/cloud-cost/cost-daily-by-service/usage-service-level.service'
import { ResourceLevelAnomalyService } from '@modules/cloud-cost/resource-level-anomaly/resource-level-anomaly.service'
import { SkuExplorerStrategyRegistry } from '@modules/sku-analysis/strategies/sku-explorer.strategy'
import { QueueModule } from '@modules/queue/queue.module'
import { AnnouncementsIngestionModule } from '@modules/announcements-ingestion/announcements-ingestion.module'

@Module({
  imports: [
    CloudResourcesModule,
    CloudCostModule,
    CloudAuthModule,
    CloudwatchModule,
    CostPredictionModule,
    SnapshotResourceModule,
    ServicePricingModule,
    CommonServiceMappingModule,
    CostDailyModule,
    TaggingModule,
    ServicePricingModule,
    ResourceMetricsModule,
    ThresholdObservationModule,
    CustomRecommendationGenerationModule,
    SnapshotRecommendationModule,
    SnapshotCommonServiceModule,
    CurrencyModule,
    ProductMappingModule,
    CostAndUsageModule,
    CreditAllocationModule,
    CommonCostAllocationModule,
    RedisCacheModule,
    DataWarehouseModule,
    DataFilterModule,
    CostServiceModule,
    QueueModule,
    AnnouncementsIngestionModule,
  ],
  providers: [
    SystemService,
    InstanceTypeService,
    ReservedInstanceTypeService,
    SnapshotResourceService,
    SkuAnalysisService,
    SkuExplorerStrategyRegistry,
    HelperService,
    CurrencyService,
    RecommendationValidator,
    UsageServiceLevelService,
    ResourceLevelAnomalyService,
  ],
  controllers: [SystemController],
  exports: [SystemService],
})
export class SystemModule {}
