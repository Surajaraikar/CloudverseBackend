import { CloudCostModule } from '../cloud-cost/cloud-cost.module'
import { CloudResourcesModule } from '../cloud-resources/cloud-resources.module'
import { HelperService } from '../helper/helper.service'
import { Module } from '@nestjs/common'
import { ProductMappingController } from './product-mapping.controller'
import { ProductMappingService } from './product-mapping.service'
import { ProductMappingResolver } from './product-mapping.resolver'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { RecommendationsModule } from '@modules/recommendations/recommendations.module'
import { ProductPodMappingService } from '@modules/product-pod-mapping/product-pod-mapping.service'
import { ProductNamespaceMappingService } from '@modules/product-namespace-mapping/product-namespace-mapping.service'
import { CostDailyService } from '@modules/cloud-cost/cost-daily/cost-daily.service'
import { CommonServiceMappingService } from '@modules/common-service-mapping/common-service-mapping.service'
import { CurrencyModule } from '@modules/currency/currency.module'
import { SnapshotProductModule } from '@modules/snapshot-product/snapshot-product.module'
import { SnapshotCommonServiceModule } from '@modules/snapshot-common-service/snapshot-common-service.module'
import { SavingsPlanService } from '@modules/savings-plan/savings-plan.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'
import { AwsCostMonthlyService } from '@modules/cloud-cost/cost-monthly/aws/aws.service'
import { CreditAllocationService } from '@modules/credit-allocation/credit-allocation.service'
import { ProductMappingUtils } from './product-mapping.utils'
import { CloudCostUtils } from '@modules/cloud-cost/cloud-cost.utils'
import { BigQueryService } from '@modules/data-warehouse/providers/bigquery/bigquery.service'
import { SavingsAllocationService } from '@modules/savings-allocation/savings-allocation.service'

@Module({
  imports: [
    CloudResourcesModule,
    CloudCostModule,
    RedisCacheModule,
    RecommendationsModule,
    CurrencyModule,
    SnapshotProductModule,
    SnapshotCommonServiceModule,
  ],
  providers: [
    CloudCostUtils,
    ProductMappingResolver,
    ProductMappingService,
    ProductMappingUtils,
    HelperService,
    ProductPodMappingService,
    ProductNamespaceMappingService,
    CostDailyService,
    CommonServiceMappingService,
    SavingsPlanService,
    CloudAuthAwsService,
    SecurityService,
    AwsCostMonthlyService,
    CreditAllocationService,
    BigQueryService,
    SavingsAllocationService,
  ],
  controllers: [ProductMappingController],
  exports: [ProductMappingService],
})
export class ProductMappingModule {}
