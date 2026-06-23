import { Optional } from '@nestjs/common'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

@ObjectType()
export class RecommendationStatusSummary {
  @Field(() => Int)
  total: number

  @Field(() => Int)
  implemented: number

  @Field(() => Int)
  approved: number

  @Field(() => Int)
  automated: number

  @Field(() => Float)
  implementedPercent: number

  @Field(() => Float)
  approvedPercent: number

  @Field(() => Float)
  automatedPercent: number
}

@ObjectType()
export class RecommendationSummary {
  @Field(() => RecommendationOverviewDetails)
  potentialSavings: RecommendationOverviewDetailsInterface

  @Field(() => RecommendationOverviewDetails)
  recommendations: RecommendationOverviewDetailsInterface

  @Field(() => RecommendationOverviewDetails)
  savedCostForThisMonth?: RecommendationOverviewDetailsInterface

  @Field(() => RecommendationOverviewDetails)
  savedCostForThisYear?: RecommendationOverviewDetailsInterface

  @Field(() => RecommendationStatusSummary, { nullable: true })
  statusSummary?: RecommendationStatusSummary
}

@ObjectType()
export class RecommendationSummaryPaasIaasItem {
  @Field(() => Float)
  potentialSavings: number

  @Field(() => Int)
  recommendations: number
}

@ObjectType()
export class RecommendationSummaryPaasIaas {
  @Field(() => RecommendationSummaryPaasIaasItem)
  iaas: RecommendationSummaryPaasIaasItem

  @Field(() => RecommendationSummaryPaasIaasItem)
  paas: RecommendationSummaryPaasIaasItem
}

type RecommendationOverviewDetailsInterface = {
  value: number
  currencyUnit?: CurrencyUnit
  total?: number
  implemented?: number
}

@ObjectType()
export class RecommendationOverviewDetails {
  @Field(() => Float)
  value: number

  @Field(() => CurrencyUnit, { nullable: true })
  currencyUnit?: CurrencyUnit

  @Optional()
  @Field(() => Float, { nullable: true })
  total?: number

  @Optional()
  @Field(() => Float, { nullable: true })
  implemented?: number
}
