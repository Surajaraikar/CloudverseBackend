import { Field, InputType } from '@nestjs/graphql'
import { IsArray, IsOptional, IsPositive } from 'class-validator'
import {
  RECOMMENDATION_CATEGORY_RESOURCE,
  CustomRecommendationSubTypeEnum,
  RecommendationTypeLabelEnum,
} from '@common/enums/recommendation-types.enum'
import { RecommendationPriority } from '@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { RecommendationOverviewEnum } from '@common/enums/recommendation-overview.enum'

@InputType()
export class RecommendationFilterInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  search?: string

  @Field(() => [Number], { nullable: true })
  @IsPositive({ each: true })
  @IsArray()
  @IsOptional()
  resourceDataIds?: Array<number>

  @Field(() => String, { nullable: true })
  @IsOptional()
  resourceCloudId?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  cloudName?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  resourceName?: string

  @Field(() => [RecommendationOverviewEnum], { nullable: true })
  @IsArray()
  @IsOptional()
  group?: Array<RecommendationOverviewEnum>

  @Field(() => [RecommendationTypeLabelEnum], { nullable: true })
  @IsArray()
  @IsOptional()
  recommendationResourceType?: Array<RecommendationTypeLabelEnum>

  @Field(() => [CustomRecommendationSubTypeEnum], { nullable: true })
  @IsArray()
  @IsOptional()
  recommendationResourceSubtype?: Array<CustomRecommendationSubTypeEnum>

  @Field(() => [CloudProvider], { nullable: true })
  @IsArray()
  @IsOptional()
  provider?: Array<CloudProvider>

  @Field(() => [RecommendationPriority], { nullable: true })
  @IsArray()
  @IsOptional()
  priority?: Array<RecommendationPriority>

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  region?: Array<string>

  @Field(() => [RecommendationState], { nullable: true })
  @IsArray()
  @IsOptional()
  acknowledge?: Array<RecommendationState>

  @Field(() => [Number], { nullable: true })
  @IsPositive({ each: true })
  @IsArray()
  @IsOptional()
  integrationIds?: Array<number>

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  accountNames?: Array<string>

  @Field(() => [Number], { nullable: true })
  @IsPositive({ each: true })
  @IsArray()
  @IsOptional()
  productIds?: Array<number>

  @Field(() => [Number], { nullable: true })
  @IsPositive({ each: true })
  @IsArray()
  @IsOptional()
  customerIds?: Array<number>

  @Field(() => [RecommendationType], { nullable: true })
  @IsArray()
  @IsOptional()
  recommendationTypes?: Array<RecommendationType>

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  recommendationType?: Array<string>

  @Field(() => [RecommendationState], { nullable: true })
  @IsArray()
  @IsOptional()
  state?: Array<RecommendationState>

  @Field(() => [Number], { nullable: true })
  @IsPositive({ each: true })
  @IsArray()
  @IsOptional()
  commonServiceIds?: Array<number>

  @Field(() => [Boolean], { nullable: true })
  @IsOptional()
  generatedBy?: Array<boolean>

  @Field(() => [RECOMMENDATION_CATEGORY_RESOURCE], { nullable: true })
  @IsOptional()
  category?: Array<RECOMMENDATION_CATEGORY_RESOURCE>

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  serviceGroups?: Array<string>

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  service?: Array<string>
}
