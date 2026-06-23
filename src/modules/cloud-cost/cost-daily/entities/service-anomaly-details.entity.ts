import { ObjectType, Field, Int, Float } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'
import { ServiceAnomalyBreakdownEntity } from './service-anomaly-breakdown.entity'
import { ServiceAnomalyStatusChangeEntity } from './service-anomaly-status-change.entity'
import { ServiceAnomalyStatusGroupEntity } from './service-anomaly-status-group.entity'

@ObjectType()
export class ServiceAnomalyDetailsEntity {
  @Field(() => String)
  provider!: string

  @Field(() => String)
  serviceName!: string

  @Field(() => Date)
  date!: Date

  @Field(() => Int, { nullable: true })
  integrationId?: number | null

  @Field(() => String, { nullable: true })
  integrationName?: string | null

  @Field(() => String, { nullable: true })
  identity?: string | null

  @Field(() => String, { nullable: true })
  identityName?: string | null

  @Field(() => Float, { nullable: true })
  impactCost?: number | null

  @Field(() => Float, { nullable: true })
  impactPercent?: number | null

  @Field(() => Float, { nullable: true })
  usageImpact?: number | null

  @Field(() => Float, { nullable: true })
  usageImpactPercent?: number | null

  @Field(() => String, { nullable: true })
  usageImpactUnit?: string | null

  @Field(() => Float, { nullable: true })
  forecastImpact7dUsd?: number | null

  @Field(() => Float, { nullable: true })
  forecastImpact30dUsd?: number | null

  @Field(() => Float, { nullable: true })
  savingsDelivered7dUsd?: number | null

  @Field(() => Float, { nullable: true })
  savingsDelivered30dUsd?: number | null

  @Field(() => GraphQLJSON, { nullable: true })
  recommendedActions?: any | null

  @Field(() => GraphQLJSON, { nullable: true })
  rca?: any | null

  @Field(() => GraphQLJSON, { nullable: true })
  aiInsights?: any | null

  // For service-level: list of accounts for selection
  @Field(() => [ServiceAnomalyBreakdownEntity], { nullable: true })
  accounts?: ServiceAnomalyBreakdownEntity[] | null

  // If integrationId provided: direct timeline events
  @Field(() => [ServiceAnomalyStatusChangeEntity], { nullable: true })
  timeline?: ServiceAnomalyStatusChangeEntity[] | null

  // If service-level: grouped timeline by integration
  @Field(() => [ServiceAnomalyStatusGroupEntity], { nullable: true })
  timelineGrouped?: ServiceAnomalyStatusGroupEntity[] | null
} 
