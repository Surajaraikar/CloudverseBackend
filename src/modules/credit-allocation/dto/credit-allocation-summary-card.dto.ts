import { ArgsType, Field } from '@nestjs/graphql'
import { CreditDiscountType } from '@common/enums/credit-discount.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ArgsType()
export class CreditAllocationSummaryCardArg {
  @Field(() => Date, { nullable: false })
  date: Date

  @Field(() => [CreditDiscountType], { nullable: true })
  type?: CreditDiscountType[]

  @Field(() => [CloudProvider], { nullable: true })
  provider?: CloudProvider[]
}
