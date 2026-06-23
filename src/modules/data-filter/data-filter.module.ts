import { forwardRef, Module } from '@nestjs/common'
import { TagService } from '../tag/tag.service'
import { DataFilterService } from './data-filter.service'
import { DataFilterResolver } from './data-filter.resolver'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'
import { SharedModule } from '@modules/shared/shared.module'
import { CostAndUsageModule } from '../cost-and-usage/cost-and-usage.module'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'
import { CurrencyModule } from '@modules/currency/currency.module'

@Module({
  imports: [
    RedisCacheModule,
    SharedModule,
    CurrencyModule,
    forwardRef(() => CostAndUsageModule),
  ],
  providers: [
    DataFilterResolver,
    DataFilterService,
    TagService,
    CloudAuthAwsService,
    SecurityService,
  ],
  exports: [DataFilterService],
})
export class DataFilterModule {}
