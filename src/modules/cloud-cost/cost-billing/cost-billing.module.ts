import { Module } from '@nestjs/common'
import { SecurityModule } from '../../security/security.module'
import { CostBillingService } from './cost-billing.service'
import { AwsCostBillingApiService } from './aws/aws.service'
import { AzureCostBillingApiService } from './azure/azure.service'
import { AlcCostBillingApiService } from './alc/alc.service'
import { DoCostBillingApiService } from './do/do.service'
import { HuaweiCostBillingApiService } from './huawei/huawei.service'
import { TccCostBillingApiService } from './tcc/tcc.service'
import { GcpCostBillingApiService } from './gcp/gcp.service'
import { CurrencyModule } from '../../currency/currency.module'
import { CostServiceModule } from '../cost-service/cost-service.module'
import { DatabricksCostBillingApiService } from './databricks/databricks.service'
import { CostTagModule } from '../cost-tag/cost-tag.module'
import { OracleCostBillingApiService } from './oci/oci.service'
import { OracleCostAndUsageService } from '@modules/cost-and-usage/oci/oracle-cur.service'
import { SnapshotProductModule } from '@modules/snapshot-product/snapshot-product.module'

@Module({
  imports: [
    SecurityModule,
    CurrencyModule,
    CostServiceModule,
    CostTagModule,
    SnapshotProductModule,
  ],
  providers: [
    CostBillingService,
    AwsCostBillingApiService,
    AzureCostBillingApiService,
    AlcCostBillingApiService,
    DoCostBillingApiService,
    HuaweiCostBillingApiService,
    TccCostBillingApiService,
    GcpCostBillingApiService,
    OracleCostBillingApiService,
    DatabricksCostBillingApiService,
    OracleCostAndUsageService,
  ],
  exports: [CostBillingService],
})
export class CostBillingModule {}
