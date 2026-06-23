import { Field, HideField } from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import { JobInfo } from '../job-info/job-info.model'
import { GraphQLJSON } from 'graphql-type-json'
import { ResourceDataState } from '../prisma/resource-data-state.enum'
import { RegionMapping } from '../region-mapping/region-mapping.model'
import { TagMapping } from '../tag-mapping/tag-mapping.model'
import { Float } from '@nestjs/graphql'
import { ProductMapping } from '../product-mapping/product-mapping.model'
import { Recommendation } from '../recommendation/recommendation.model'
import { RecommenderInsight } from '../recommender-insight/recommender-insight.model'
import { ResourceDataCount } from './resource-data-count.output'
import { ResourceDataPricingModeEnum } from '@common/enums/resource-data-pricing-mode.enum'

@ObjectType()
export class ResourceData {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: false })
  cloudId!: string

  @Field(() => String, { nullable: true })
  name!: string | null

  @Field(() => Int, { nullable: false })
  jobInfoId!: number

  @Field(() => JobInfo, { nullable: false })
  jobInfo?: JobInfo

  @Field(() => GraphQLJSON, { nullable: true })
  variant!: any | null

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isDeleted!: boolean

  @Field(() => ResourceDataState, { nullable: false, defaultValue: 'UNKNOWN' })
  resourceState!: keyof typeof ResourceDataState

  @Field(() => Date, { nullable: true })
  resourceCreatedTime!: Date | null

  @Field(() => String, { nullable: true })
  regionId!: string | null

  @Field(() => RegionMapping, { nullable: true })
  region?: RegionMapping | null

  @Field(() => String, { nullable: true })
  zoneId!: string | null

  @Field(() => Int, { nullable: true })
  createdBy!: number | null

  @Field(() => Int, { nullable: true })
  updatedBy!: number | null

  @Field(() => Date, { nullable: false })
  createdAt!: Date

  @Field(() => Date, { nullable: false })
  updatedAt!: Date

  @Field(() => [TagMapping], { nullable: true })
  tagMapping?: Array<TagMapping>

  @Field(() => Float, { nullable: true })
  accruedCost!: number | null

  @Field(() => [ProductMapping], { nullable: true })
  productMapping?: Array<ProductMapping>

  @Field(() => [Recommendation], { nullable: true })
  recommendation?: Array<Recommendation>

  @Field(() => [RecommenderInsight], { nullable: true })
  recommenderInsight?: Array<RecommenderInsight>

  @Field(() => ResourceDataPricingModeEnum, { nullable: true })
  pricingMode?: keyof typeof ResourceDataPricingModeEnum

  @Field(() => ResourceDataCount, { nullable: false })
  _count?: ResourceDataCount
}
