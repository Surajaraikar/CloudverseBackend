import { ObjectType, Field, Int, Float } from '@nestjs/graphql'
import { ResourceAnomalyEntity } from './resource-anomaly.entity'

@ObjectType('ResourceAnomalyPageInfo')
export class ResourceAnomalyPageInfo {
  @Field(() => Int)
  currentPage!: number

  @Field(() => Boolean)
  hasNextPage!: boolean

  @Field(() => Boolean)
  hasPrevPage!: boolean

  @Field(() => Int)
  nodeCount!: number
}

@ObjectType()
export class ResourceAnomaliesResponse {
  @Field(() => Date)
  lastUpdatedAt!: Date

  @Field(() => [ResourceAnomalyEntity])
  nodes!: ResourceAnomalyEntity[]

  @Field(() => ResourceAnomalyPageInfo)
  pageInfo!: ResourceAnomalyPageInfo

  @Field(() => Int)
  totalCount!: number

  @Field(() => Float)
  serviceImpactCost!: number

  @Field(() => Float)
  serviceImpactPercent!: number

  @Field(() => String)
  serviceSeverity!: string

  @Field(() => String)
  serviceName!: string

  @Field(() => Float)
  serviceActualCostInUsd!: number

  @Field(() => Float)
  serviceUsageImpact!: number

  @Field(() => Float)
  serviceUsageImpactPercent!: number

  @Field(() => Float)
  serviceUsageQuantity!: number
} 