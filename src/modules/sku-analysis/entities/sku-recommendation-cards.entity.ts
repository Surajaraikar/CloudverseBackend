import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
class RecommendationCard {
  @Field(() => Int)
  recommendations: number

  @Field(() => Float)
  potentialSavings: number
}

@ObjectType()
export class SkuRecommendationCards {
  @Field(() => RecommendationCard)
  regionChange: RecommendationCard

  @Field(() => RecommendationCard)
  providerChange: RecommendationCard

  @Field(() => RecommendationCard)
  platformChange: RecommendationCard
}
