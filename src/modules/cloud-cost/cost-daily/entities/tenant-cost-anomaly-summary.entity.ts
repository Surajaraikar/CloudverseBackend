import { Field, ObjectType, Int, Float } from '@nestjs/graphql'

/**
 * Tenant Cost Anomaly Summary Entity
 * 
 * This entity provides a comprehensive view of cost anomalies across different timeframes
 * and their potential impact on cost optimization.
 * 
 * Key Field Differences:
 * 
 * - potentialSaving: Represents PROJECTED savings based on historical data from 2 days ago.
 *   This is calculated by:
 *   1. Selecting data from 2 days ago (to account for data update delays)
 *   2. Summing the impactCost of all services for the specific organization for that date
 *   3. Multiplying by the count of days between fromDate and toDate
 *   This gives a forward-looking projection of potential savings if anomalies persist for the organization.
 *   Note: This is organization-specific, not global.
 * 
 * - totalCostImpactServiceLevel: Represents CURRENT anomaly impact - the actual
 *   cost impact of anomalies detected in the current time window for the specific organization.
 *   This is the sum of all positive impactCost values for the specified date range.
 * 
 * - solveBefore: Represents the recommended deadline for resolving anomalies.
 *   Calculated as: toDate + count of days between fromDate and toDate
 *   This provides a timeline for when anomalies should be addressed.
 * 
 * The distinction allows users to understand:
 * 1. Current anomaly impact for their organization (totalCostImpactServiceLevel)
 * 2. Future savings potential if anomalies are addressed for their organization (potentialSaving)
 * 3. Recommended resolution timeline (solveBefore)
 */
@ObjectType()
export class TenantCostAnomalySummaryEntity {
  @Field(() => Int)
  count: number

  @Field(() => Float)
  totalCostImpact: number

  @Field(() => Float)
  positiveCostImpact: number

  @Field(() => Float)
  negativeCostImpact: number

  @Field(() => Float)
  totalCost: number

  @Field(() => Float)
  projectedCost: number

  @Field(() => Float)
  potentialSaving: number

  @Field(() => Float)
  totalSavingsDelivered7dUsd: number

  @Field(() => Float)
  totalSavingsDelivered30dUsd: number

  @Field(() => String)
  currency: string

  @Field(() => Date)
  referenceDate: Date

  @Field(() => Float)
  totalCostImpactServiceLevel: number

  @Field(() => Int)
  deltaCount: number

  @Field(() => Int)
  critical: number

  @Field(() => Date)
  solveBefore: Date
}
