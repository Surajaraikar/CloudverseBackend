import { forwardRef, Module } from '@nestjs/common'
import { CloudAuthService } from './cloud-auth.service'
import { CloudAuthAwsService } from './aws/aws.service'
import { CloudAuthDoService } from './do/do.service'
import { CloudAuthGcpService } from './gcp/gcp.service'
import { CloudAuthAzureService } from './azure/azure.service'
import { AuditLogModule } from '../audit-log/audit-log.module'
import { CloudAuthTencentService } from './tencent/tencent.service'
import { CloudAuthHuaweiService } from './huawei/huawei.service'
import { CloudAuthAlcService } from './alc/alc.service'
import { SecurityModule } from '../security/security.module'
import { DataFilterService } from '../data-filter/data-filter.service'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'
import { SharedModule } from '@modules/shared/shared.module'
import { CloudAuthDataBricksService } from './databricks/databricks.service'
import { CloudAuthOracleService } from './oci/oracle.service'
import { CloudAuthDatadogService } from './datadog/datadog.service'
import { CostServiceModule } from '../cloud-cost/cost-service/cost-service.module'
import { CostAndUsageModule } from '../cost-and-usage/cost-and-usage.module'
import { DataFilterModule } from '../data-filter/data-filter.module'
import { CurrencyModule } from '@modules/currency/currency.module'

@Module({
  imports: [
    AuditLogModule,
    SecurityModule,
    RedisCacheModule,
    SharedModule,
    CurrencyModule,
    forwardRef(() => CostServiceModule),
    forwardRef(() => CostAndUsageModule),
    forwardRef(() => DataFilterModule),
  ],
  providers: [
    CloudAuthService,
    CloudAuthAwsService,
    CloudAuthDoService,
    CloudAuthGcpService,
    CloudAuthAzureService,
    CloudAuthHuaweiService,
    CloudAuthAlcService,
    CloudAuthTencentService,
    CloudAuthDataBricksService,
    CloudAuthOracleService,
    CloudAuthDatadogService,
    DataFilterService,
  ],
  exports: [CloudAuthService, CloudAuthAwsService],
})
export class CloudAuthModule {}
