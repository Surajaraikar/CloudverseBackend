import { Field, Float, ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { RecommendationEntity } from './recommendation.entity'

@ObjectType()
export class RecommendationsConnection extends PaginatedAbstraction(
  RecommendationEntity,
) {
  @Field(() => Float, { nullable: true })
  totalSaving: number
}
