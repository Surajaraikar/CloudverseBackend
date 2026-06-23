import { ObjectType, Field, Int, Float } from '@nestjs/graphql'
import { ServiceAnomalyBreakdownEntity } from './service-anomaly-breakdown.entity'
import { ServiceAnomalyStatus } from '@common/enums/service-anomaly-status.enum'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
export class ServiceAnomalyEntity {
  @Field(() => String)
  provider!: string

  @Field(() => String)
  serviceName!: string

  @Field(() => Float, { nullable: true })
  averageInUsd?: number | null

  @Field(() => Float, { nullable: true })
  actualCostInUsd?: number | null

  @Field(() => Float, { nullable: true })
  predictedCostInUsd?: number | null

  @Field(() => Float, { nullable: true })
  impactCost?: number | null

  @Field(() => Float, { nullable: true })
  impactPercent?: number | null

  @Field(() => Float, { nullable: true })
  forecastImpactUsd?: number | null

  @Field(() => Float, { nullable: true })
  forecastImpact7dUsd?: number | null

  @Field(() => Float, { nullable: true })
  forecastImpact30dUsd?: number | null

  @Field(() => Float, { nullable: true })
  savingsDelivered7dUsd?: number | null

  @Field(() => Float, { nullable: true })
  savingsDelivered30dUsd?: number | null

  @Field(() => String, { nullable: true })
  severity?: 'High' | 'Medium' | 'Low' | null

  @Field(() => String, { nullable: true })
  description?: string | null

  // New status fields
  @Field(() => ServiceAnomalyStatus)
  status!: ServiceAnomalyStatus

  @Field(() => String, { nullable: true })
  statusReason?: string | null

  @Field(() => String, { nullable: true })
  statusUpdatedAt?: string | null

  @Field(() => String, { nullable: true })
  usageUnit?: string | null

  @Field(() => Float, { nullable: true })
  averageUsage?: number | null

  @Field(() => Float, { nullable: true })
  usageImpact?: number | null

  @Field(() => Float, { nullable: true })
  usageImpactPercent?: number | null

  @Field(() => Float, { nullable: true })
  usageImpactValue?: number | null

  @Field(() => String, { nullable: true })
  usageImpactUnit?: string | null

  @Field(() => String, { nullable: true })
  usageImpactDisplay?: string | null

  @Field(() => Date)
  date!: Date

  @Field(() => [ServiceAnomalyBreakdownEntity], { nullable: true })
  breakdown?: ServiceAnomalyBreakdownEntity[] | null

  @Field(() => GraphQLJSON, { nullable: true })
  aiInsights?: Record<string, any> | null
} 
