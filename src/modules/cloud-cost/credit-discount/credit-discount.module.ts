import { Module } from '@nestjs/common'
import { SecurityModule } from '../../security/security.module'
import { CreditDiscountService } from './credit-discount.service'
import { AwsCreditDiscountApiService } from './aws/aws.service'
import { CurrencyModule } from '../../currency/currency.module'
import { RedlockModule } from '@modules/redlock/redlock.module'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { CreditAllocationModule } from '@modules/credit-allocation/credit-allocation.module'
import { GcpCreditDiscountApiService } from './gcp/gcp.service'

@Module({
  imports: [
    SecurityModule,
    CurrencyModule,
    RedlockModule,
    CreditAllocationModule,
  ],
  providers: [
    AwsCreditDiscountApiService,
    CloudAuthAwsService,
    CreditDiscountService,
    GcpCreditDiscountApiService,
  ],
  exports: [CreditDiscountService, GcpCreditDiscountApiService],
})
export class CreditDiscountModule {}
