import { Module } from '@nestjs/common'

import { SharedService } from '@modules/shared/shared.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'

import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

import { SnapshotProductService } from './snapshot-product.service'
import { AwsCostMonthlyService } from '@modules/cloud-cost/cost-monthly/aws/aws.service'
import { RedisModule } from '@modules/cloud-resources/db/redis/redis.module'
import { SnapshotProductResolver } from './snapshot-product.resolver'
import { CostAndUsageModule } from '@modules/cost-and-usage/cost-and-usage.module'
import { CurrencyModule } from '@modules/currency/currency.module'

@Module({
  imports: [RedisCacheModule, RedisModule, CostAndUsageModule, CurrencyModule],
  providers: [
    SnapshotProductResolver,
    SnapshotProductService,
    SharedService,
    CloudAuthAwsService,
    SecurityService,
    AwsCostMonthlyService,
  ],
  exports: [
    SharedService,
    SnapshotProductService,
    CloudAuthAwsService,
    AwsCostMonthlyService,
  ],
})
export class SnapshotProductModule {}
