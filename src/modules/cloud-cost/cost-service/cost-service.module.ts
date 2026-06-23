import { forwardRef, Module } from '@nestjs/common'
import { SecurityModule } from '../../security/security.module'
import { CurrencyModule } from '../../currency/currency.module'
import { CostService } from './cost-service.service'
import { AliCloudCostService } from './alc/alc.service'
import { GcpCloudCostService } from './gcp/gcp.service'
import { AzureCloudCostService } from './azure/azure.service'
import { AzureCostDailyApiService } from '../cost-daily/azure/azure.service'
import { DatabricksCostService } from './databricks/databricks.service'
import { CostAndUsageFactory } from '@modules/cost-and-usage/factory/cost-and-usage.factory'
import { AwsCostAndUsageService } from '@modules/cost-and-usage/aws/aws-cur.service'
import { AzureCostAndUsageService } from '@modules/cost-and-usage/azure/azure-cur.service'
import { GcpCostAndUsageService } from '@modules/cost-and-usage/gcp/gcp-cur.service'
import { DatabricksCostAndUsageService } from '@modules/cost-and-usage/databricks/databricks-cur.service'
import { OracleCostAndUsageService } from '@modules/cost-and-usage/oci/oracle-cur.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { CloudAuthModule } from '@modules/cloud-auth/cloud-auth.module'
import { PrismaService } from '@modules/prisma/prisma.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'

@Module({
  imports: [
    SecurityModule,
    CurrencyModule,
    RedisCacheModule,
    forwardRef(() => CloudAuthModule),
  ],
  providers: [
    CostService,
    AwsCostAndUsageService,
    AzureCostAndUsageService,
    GcpCostAndUsageService,
    DatabricksCostAndUsageService,
    OracleCostAndUsageService,
    AliCloudCostService,
    GcpCloudCostService,
    AzureCloudCostService,
    AzureCostDailyApiService,
    DatabricksCostService,
    CostAndUsageFactory,
  ],
  exports: [CostService],
})
export class CostServiceModule {}
