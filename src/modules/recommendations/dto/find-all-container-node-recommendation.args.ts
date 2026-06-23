import { Type } from 'class-transformer'
import { IsOptional, ValidateNested } from 'class-validator'
import { ArgsType, Field, InputType, OmitType } from '@nestjs/graphql'
import { FindManyRecommendationArgs } from '@generated/prisma-nestjs-graphql/recommendation/find-many-recommendation.args'
import { RecommendationOrder } from './recommendation-order.input'

@InputType()
export class ContainerNodeRecommendationsFilterInput {
  @Field(() => [Number], { nullable: true })
  @IsOptional()
  clusterIds?: number[]

  @Field(() => Number, { nullable: true })
  @IsOptional()
  nodeId?: number

  @Field(() => Number, { nullable: true })
  @IsOptional()
  integrationId?: number

  @Field(() => [Number], { nullable: true })
  @IsOptional()
  integrationIds?: number[]

  @Field(() => [Number], { nullable: true })
  @IsOptional()
  resourceDataIds: number[]
}

@ArgsType()
export class DescribeContainerNodeRecommendationsArgs extends OmitType(
  FindManyRecommendationArgs,
  ['where', 'orderBy'],
) {
  @Field(() => ContainerNodeRecommendationsFilterInput, {
    nullable: true,
    defaultValue: {},
  })
  @Type(() => ContainerNodeRecommendationsFilterInput)
  @ValidateNested()
  @IsOptional()
  filter?: ContainerNodeRecommendationsFilterInput

  @Field(() => [RecommendationOrder], { nullable: true })
  @Type(() => RecommendationOrder)
  @ValidateNested()
  @IsOptional()
  orderBy?: any
}
