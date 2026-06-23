import { Module } from '@nestjs/common'
import { SecurityModule } from '../../security/security.module'

import { CurrencyModule } from '../../currency/currency.module'
import { CostTagService } from './cost-tag.service'
import { DatabricksCostTagService } from './databricks/databricks.service'

@Module({
  imports: [SecurityModule, CurrencyModule],
  providers: [CostTagService, DatabricksCostTagService],
  exports: [CostTagService],
})
export class CostTagModule {}
