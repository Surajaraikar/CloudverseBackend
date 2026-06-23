import { Field, ObjectType, Int, Float } from '@nestjs/graphql'

@ObjectType()
export class PerspectiveCostAnomalySummaryEntity {
  @Field(() => Int)
  count: number

  @Field(() => Float)
  totalCostImpact: number

  @Field(() => Float)
  positiveCostImpact: number

  @Field(() => Float)
  negativeCostImpact: number

  @Field(() => Float)
  totalCost: number
}
