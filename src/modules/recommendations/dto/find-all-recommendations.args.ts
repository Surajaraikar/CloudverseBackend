import { ArgsType, Field, OmitType } from '@nestjs/graphql'
import { FindManyRecommendationArgs } from '../../../@generated/prisma-nestjs-graphql/recommendation/find-many-recommendation.args'
import { Type } from 'class-transformer'
import { IsOptional, ValidateNested } from 'class-validator'
import { RecommendationFilterInput } from './recommendation-filter.input'
import { RecommendationOrder } from './recommendation-order.input'

@ArgsType()
export class FindAllRecommendationsArgs extends OmitType(
  FindManyRecommendationArgs,
  ['where', 'orderBy'],
) {
  @Field(() => RecommendationFilterInput, { nullable: true, defaultValue: {} })
  @Type(() => RecommendationFilterInput)
  @ValidateNested()
  @IsOptional()
  filter?: RecommendationFilterInput

  @Field(() => [RecommendationOrder], { nullable: true })
  @Type(() => RecommendationOrder)
  @ValidateNested()
  @IsOptional()
  orderBy?: RecommendationOrder[]

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}
