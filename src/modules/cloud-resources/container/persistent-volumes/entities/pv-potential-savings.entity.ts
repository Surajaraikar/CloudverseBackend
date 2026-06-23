import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PVPotentialSavingsEntity {
  @Field(() => Float)
  avgCost: number

  @Field(() => Float)
  potentialSaving: number

  @Field(() => Float)
  percentage: number

  @Field(() => Int)
  totalRecommendation: number
}
