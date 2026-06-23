import { Module } from '@nestjs/common'
import { CostDailyService } from './cost-daily.service'
import { CostDailyResolver } from './cost-daily.resolver'
import { AwsCostDailyApiService } from './aws/aws.service'
import { GcpCostDailyApiService } from './gcp/gcp.service'
import { AlcCostDailyApiService } from './alc/alc.service'
import { AzureCostDailyApiService } from './azure/azure.service'
import { HuaweiCostDailyApiService } from './huawei/huawei.service'
import { TccCostDailyApiService } from '@modules/cloud-cost/cost-daily/tcc/tcc.service'
import { SecurityModule } from '../../security/security.module'
import { CostDailyController } from './cost-daily.controller'
import { CurrencyModule } from '../../currency/currency.module'
import { SnapshotProductModule } from '@modules/snapshot-product/snapshot-product.module'
import { SnapshotCommonServiceModule } from '@modules/snapshot-common-service/snapshot-common-service.module'
import { BigQueryService } from '@modules/data-warehouse/providers/bigquery/bigquery.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { UsageServiceLevelService } from '@modules/cloud-cost/cost-daily-by-service/usage-service-level.service'

@Module({
  imports: [
    SecurityModule,
    CurrencyModule,
    SnapshotProductModule,
    SnapshotCommonServiceModule,
    RedisCacheModule,
  ],
  controllers: [CostDailyController],
  providers: [
    CostDailyResolver,
    CostDailyService,
    AwsCostDailyApiService,
    GcpCostDailyApiService,
    AlcCostDailyApiService,
    AzureCostDailyApiService,
    HuaweiCostDailyApiService,
    TccCostDailyApiService,
    BigQueryService,
    UsageServiceLevelService,
  ],
  exports: [CostDailyService, AzureCostDailyApiService],
})
export class CostDailyModule {}
