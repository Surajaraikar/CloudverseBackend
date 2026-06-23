import { Field } from '@nestjs/graphql'
import { InputType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import * as Validator from 'class-validator'
import { CloudProvider } from '../prisma/cloud-provider.enum'
import { RecommendationPriority } from '../prisma/recommendation-priority.enum'
import { Float } from '@nestjs/graphql'
import { CurrencyUnit } from '../prisma/currency-unit.enum'
import { CloudRecommendationState } from '../prisma/cloud-recommendation-state.enum'
import { RecommendationState } from '../prisma/recommendation-state.enum'
import { RecommendationType } from '../prisma/recommendation-type.enum'
import { GraphQLJSON } from 'graphql-type-json'
import { RecommenderInsightUncheckedCreateNestedManyWithoutRecommendationInput } from '../recommender-insight/recommender-insight-unchecked-create-nested-many-without-recommendation.input'

@InputType()
export class RecommendationUncheckedCreateInput {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(() => String, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsString()
  title?: string

  @Field(() => String, { nullable: true })
  @Validator.IsNotEmpty()
  @Validator.IsString()
  description?: string

  @Field(() => CloudProvider, { nullable: false })
  @Validator.IsNotEmpty()
  @Validator.IsEnum(CloudProvider)
  provider!: keyof typeof CloudProvider

  @Field(() => Int, { nullable: true })
  resourceDataId?: number

  @Field(() => String, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsString()
  regionId?: string

  @Field(() => String, { nullable: false })
  @Validator.IsNotEmpty()
  @Validator.IsString()
  recommendationCloudId!: string

  @Field(() => RecommendationPriority, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsEnum(RecommendationPriority)
  priority?: keyof typeof RecommendationPriority

  @Field(() => Float, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsNumber()
  potentialSaving?: number

  @Field(() => Float, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsNumber()
  currentCost?: number

  @Field(() => String, { nullable: true })
  @Validator.IsOptional()
  currencyUnit?: string

  @Field(() => CloudRecommendationState, { nullable: false })
  @Validator.IsNotEmpty()
  @Validator.IsEnum(CloudRecommendationState)
  cloudState!: keyof typeof CloudRecommendationState

  @Field(() => RecommendationState, { nullable: false })
  @Validator.IsNotEmpty()
  @Validator.IsEnum(RecommendationState)
  state!: keyof typeof RecommendationState

  @Field(() => String, { nullable: true })
  @Validator.IsNotEmpty()
  @Validator.IsString()
  location?: string

  @Field(() => String, { nullable: true })
  @Validator.IsNotEmpty()
  @Validator.IsString()
  action?: string

  @Field(() => String, { nullable: true })
  @Validator.IsString()
  @Validator.IsOptional()
  category?: string

  @Field(() => String, { nullable: true })
  @Validator.IsString()
  @Validator.IsOptional()
  reason?: string

  @Field(() => Int, { nullable: true })
  @Validator.IsNumber()
  @Validator.IsOptional()
  durationInSecond?: number

  @Field(() => Date, { nullable: true })
  lastRefreshTime?: Date | string

  @Field(() => String, { nullable: true })
  displayResourceConsoleUrl?: string

  @Field(() => String, { nullable: true })
  resourceConsoleUrl?: string

  @Field(() => RecommendationType, { nullable: true })
  @Validator.IsNotEmpty()
  @Validator.IsEnum(RecommendationType)
  type?: keyof typeof RecommendationType

  @Field(() => GraphQLJSON, { nullable: true })
  @Validator.IsOptional()
  variant?: any

  @Field(() => String, { nullable: true })
  @Validator.IsString()
  @Validator.IsOptional()
  subType?: string

  @Field(() => Boolean, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsBoolean()
  isDeleted?: boolean

  @Field(() => Boolean, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsBoolean()
  isCustom?: boolean

  @Field(() => Date, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsDate()
  createdAt?: Date | string

  @Field(() => Date, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsDate()
  updatedAt?: Date | string

  @Field(() => Int, { nullable: false })
  jobInfoId!: number

  @Field(
    () => RecommenderInsightUncheckedCreateNestedManyWithoutRecommendationInput,
    { nullable: true },
  )
  recommenderInsight?: RecommenderInsightUncheckedCreateNestedManyWithoutRecommendationInput
}
