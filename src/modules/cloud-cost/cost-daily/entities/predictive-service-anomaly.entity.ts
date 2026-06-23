import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PredictiveServiceAnomalyEntity {
  @Field(() => String)
  serviceName!: string

  @Field(() => Float, { nullable: true })
  predictedCostInUsd?: number | null

  @Field(() => Float, { nullable: true })
  averageInUsd?: number | null

  @Field(() => Float, { nullable: true })
  averageUsage?: number | null

  @Field(() => Date)
  date!: Date

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field(() => Float, { nullable: true })
  impactCost?: number | null

  @Field(() => Float, { nullable: true })
  impactPercent?: number | null

  @Field(() => String, { nullable: true })
  severity?: string | null

  @Field(() => Float, { nullable: true })
  usageImpact?: number | null

  @Field(() => Float, { nullable: true })
  usageImpactPercent?: number | null

  @Field(() => Float, { nullable: true })
  usageImpactValue?: number | null

  @Field(() => String, { nullable: true })
  usageImpactUnit?: string | null

  @Field(() => String, { nullable: true })
  aiInsights?: string | null

  @Field(() => Float, { nullable: true })
  potentialSaving?: number | null

  @Field(() => Float, { nullable: true })
  modelAccuracy?: number | null
}

@ObjectType()
export class PredictiveServiceAnomaliesPageInfo {
  @Field(() => Number)
  currentPage!: number

  @Field(() => Boolean)
  hasNextPage!: boolean

  @Field(() => Boolean)
  hasPrevPage!: boolean

  @Field(() => Number)
  nodeCount!: number
}

@ObjectType()
export class PredictiveServiceAnomaliesResponse {
  @Field(() => Date)
  lastUpdatedAt!: Date

  @Field(() => [PredictiveServiceAnomalyEntity])
  nodes!: PredictiveServiceAnomalyEntity[]

  @Field(() => PredictiveServiceAnomaliesPageInfo)
  pageInfo!: PredictiveServiceAnomaliesPageInfo

  @Field(() => Number)
  totalCount!: number
}


