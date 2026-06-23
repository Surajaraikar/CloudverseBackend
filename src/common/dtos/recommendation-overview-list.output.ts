import { Field, Float, ObjectType } from '@nestjs/graphql'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

@ObjectType()
export class RecommendationOverviewList {
  @Field(() => String)
  type?: string

  @Field(() => [RecommendationOverview])
  recommendations: RecommendationOverview[]
}

@ObjectType()
export class RecommendationOverview {
  @Field(() => Float)
  potentialSaving?: number

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => CurrencyUnit, { nullable: true })
  currencyUnit?: CurrencyUnit
}
