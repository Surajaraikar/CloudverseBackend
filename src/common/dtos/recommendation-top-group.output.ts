import { Field, ObjectType } from '@nestjs/graphql'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

@ObjectType()
export class TopGroupRecommendation {
  @Field(() => String)
  type: string

  @Field(() => Number)
  potentialSavings: number

  @Field(() => CurrencyUnit)
  currencyUnit: CurrencyUnit
}
