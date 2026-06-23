import { Field, Float, ObjectType } from '@nestjs/graphql'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

@ObjectType()
export class RecommendationCountByCategory {
  @Field(() => String)
  label: string

  @Field(() => String, { nullable: true })
  serviceGroupId?: string

  @Field(() => Number)
  value: number

  @Field(() => Float)
  potentialSavings: number

  @Field(() => Float)
  currentSpend: number

  @Field(() => Float, { nullable: true })
  optimizedSpend?: number

  @Field(() => CurrencyUnit)
  currencyUnit: CurrencyUnit
}
