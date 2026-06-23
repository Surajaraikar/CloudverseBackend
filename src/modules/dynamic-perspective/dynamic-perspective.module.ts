import { Module } from '@nestjs/common'

import { SharedService } from '@modules/shared/shared.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'

import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

import { DynamicPerspectiveService } from './dynamic-perspective.service'
import { AwsCostMonthlyService } from '@modules/cloud-cost/cost-monthly/aws/aws.service'
import { RedisModule } from '@modules/cloud-resources/db/redis/redis.module'
import { DynamicPerspectiveResolver } from './dynamic-perspective.resolver'
import { CostAndUsageModule } from '@modules/cost-and-usage/cost-and-usage.module'
import { CurrencyModule } from '@modules/currency/currency.module'

@Module({
  imports: [RedisCacheModule, RedisModule, CostAndUsageModule, CurrencyModule],
  providers: [
    DynamicPerspectiveResolver,
    DynamicPerspectiveService,
    SharedService,
    CloudAuthAwsService,
    SecurityService,
    AwsCostMonthlyService,
  ],
  exports: [
    SharedService,
    DynamicPerspectiveService,
    CloudAuthAwsService,
    AwsCostMonthlyService,
  ],
})
export class DynamicPerspectiveModule {}