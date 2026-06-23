import { Field } from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import { CloudProvider } from '../prisma/cloud-provider.enum'
import { ResourceData } from '../resource-data/resource-data.model'
import { RegionMapping } from '../region-mapping/region-mapping.model'
import { RecommendationPriority } from '../prisma/recommendation-priority.enum'
import { Float } from '@nestjs/graphql'
import { CurrencyUnit } from '../prisma/currency-unit.enum'
import { CloudRecommendationState } from '../prisma/cloud-recommendation-state.enum'
import { RecommendationState } from '../prisma/recommendation-state.enum'
import { RecommendationType } from '../prisma/recommendation-type.enum'
import { GraphQLJSON } from 'graphql-type-json'
import { JobInfo } from '../job-info/job-info.model'
import { RecommenderInsight } from '../recommender-insight/recommender-insight.model'
import { RecommendationCount } from './recommendation-count.output'

@ObjectType()
export class Recommendation {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: true })
  title!: string | null

  @Field(() => String, { nullable: true })
  description!: string | null

  @Field(() => CloudProvider, { nullable: false })
  provider!: keyof typeof CloudProvider

  @Field(() => Int, { nullable: true })
  resourceDataId!: number | null

  @Field(() => ResourceData, { nullable: true })
  resourceData?: ResourceData | null

  @Field(() => String, { nullable: true })
  regionId!: string | null

  @Field(() => RegionMapping, { nullable: true })
  region?: RegionMapping | null

  @Field(() => String, { nullable: false })
  recommendationCloudId!: string

  @Field(() => RecommendationPriority, { nullable: true })
  priority!: keyof typeof RecommendationPriority | null

  @Field(() => Float, { nullable: true })
  potentialSaving!: number | null

  @Field(() => String, { nullable: true })
  currencyUnit!: string | null

  @Field(() => CloudRecommendationState, { nullable: false })
  cloudState!: keyof typeof CloudRecommendationState

  @Field(() => RecommendationState, { nullable: false })
  state!: keyof typeof RecommendationState

  @Field(() => RecommendationState, { nullable: true })
  errorState?: keyof typeof RecommendationState

  @Field(() => String, { nullable: true })
  location!: string | null

  @Field(() => String, { nullable: true })
  action!: string | null

  @Field(() => String, { nullable: true })
  category!: string | null

  @Field(() => String, { nullable: true })
  reason!: string | null

  @Field(() => Int, { nullable: true })
  durationInSecond!: number | null

  @Field(() => Date, { nullable: true })
  lastRefreshTime!: Date | null

  @Field(() => String, { nullable: true })
  displayResourceConsoleUrl!: string | null

  @Field(() => String, { nullable: true })
  resourceConsoleUrl!: string | null

  @Field(() => RecommendationType, { nullable: false, defaultValue: 'ASSET' })
  type!: keyof typeof RecommendationType

  @Field(() => GraphQLJSON, { nullable: true })
  variant!: any | null

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isDeleted!: boolean

  @Field(() => Date, { nullable: false })
  createdAt!: Date

  @Field(() => Date, { nullable: false })
  updatedAt!: Date

  @Field(() => Int, { nullable: true })
  jobInfoId!: number | null

  @Field(() => JobInfo, { nullable: true })
  jobInfo?: JobInfo | null

  @Field(() => [RecommenderInsight], { nullable: true })
  recommenderInsight?: Array<RecommenderInsight>

  @Field(() => RecommendationCount, { nullable: false })
  _count?: RecommendationCount

  @Field(() => Boolean, { nullable: false })
  isCustom!: boolean

  @Field(() => String, { nullable: true })
  subType?: string | null
}
