import { Field, Float, ObjectType, Int } from '@nestjs/graphql'

@ObjectType()
export class RecommendationOverviewSummaryCard {
  @Field(() => Float, { nullable: true })
  averageMonthlyCost?: number

  @Field(() => Int, { nullable: true })
  totalCount?: number

  @Field(() => Float, { nullable: true })
  potentialSavings?: number

  @Field(() => Float, { nullable: true })
  currentSpend?: number

  @Field(() => Float, { nullable: true })
  optimizedSpend?: number

  @Field(() => Float, { nullable: true })
  realizedSavings?: number
}
