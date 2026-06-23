import { forwardRef, Module } from '@nestjs/common'
import { CostAndUsageService } from './cost-and-usage.service'
import { CostAndUsageResolver } from './cost-and-usage.resolver'
import { OracleCostAndUsageService } from './oci/oracle-cur.service'
import { SecurityModule } from '../security/security.module'
import { CurrencyModule } from '@modules/currency/currency.module'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'
import { CostAndUsageFactory } from './factory/cost-and-usage.factory'
import { AwsCostAndUsageService } from './aws/aws-cur.service'
import { AzureCostAndUsageService } from './azure/azure-cur.service'
import { GcpCostAndUsageService } from './gcp/gcp-cur.service'
import { DatabricksCostAndUsageService } from './databricks/databricks-cur.service'
import { CurrencyService } from '@modules/currency/currency.service'
import { JobScheduleService } from '@modules/job-schedule/job-schedule.service'
import { SharedService } from '@modules/shared/shared.service'
import { CloudAuthModule } from '@modules/cloud-auth/cloud-auth.module'
import { PrismaService } from '@modules/prisma/prisma.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { DataFilterModule } from '../data-filter/data-filter.module'
import { CostAndUsageController } from './cost-and-usage.controller'

@Module({
  imports: [
    SecurityModule,
    CurrencyModule,
    RedisCacheModule,
    forwardRef(() => CloudAuthModule),
    forwardRef(() => DataFilterModule),
  ],
  providers: [
    JobScheduleService,
    CostAndUsageResolver,
    CostAndUsageService,
    AzureCostAndUsageService,
    GcpCostAndUsageService,
    DatabricksCostAndUsageService,
    OracleCostAndUsageService,
    CostAndUsageFactory,
    CurrencyService,
    SharedService,
    AwsCostAndUsageService,
  ],
  controllers: [CostAndUsageController],
  exports: [CostAndUsageService, AwsCostAndUsageService],
})
export class CostAndUsageModule {}
