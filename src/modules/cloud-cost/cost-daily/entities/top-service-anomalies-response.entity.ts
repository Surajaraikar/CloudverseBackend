import { ObjectType, Field, Int } from '@nestjs/graphql'
import { ServiceAnomalyEntity } from './service-anomaly.entity'

@ObjectType('ServiceAnomalyPageInfo')
export class ServiceAnomalyPageInfo {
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
export class TopServiceAnomaliesResponse {
  @Field(() => Date)
  lastUpdatedAt!: Date

  @Field(() => [ServiceAnomalyEntity])
  nodes!: ServiceAnomalyEntity[]

  @Field(() => ServiceAnomalyPageInfo)
  pageInfo!: ServiceAnomalyPageInfo

  @Field(() => Int)
  totalCount!: number
} 