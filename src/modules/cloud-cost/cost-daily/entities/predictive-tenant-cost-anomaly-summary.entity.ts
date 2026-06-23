import { Field, ObjectType, Int, Float } from '@nestjs/graphql'

/**
 * Predictive Tenant Cost Anomaly Summary Entity
 * 
 * This entity provides a comprehensive view of PREDICTED cost anomalies
 * showing potential future costs and savings opportunities.
 * 
 * Key Fields:
 * 
 * - totalPotentialSavings: Sum of all potential_saving from predicted anomalies
 * - modelAccuracy: Average model accuracy (R2 score) across all predicted services
 * - count: Total number of predicted anomalies
 * - critical: Count of anomalies with severity = 'High'
 * - deltaCount: Change in anomaly count compared to previous period
 * - projectedCost: Sum of predicted costs for all anomalous services
 */
@ObjectType()
export class PredictiveTenantCostAnomalySummaryEntity {
  @Field(() => Int)
  count: number

  @Field(() => Float)
  totalPotentialSavings: number

  @Field(() => Float, { nullable: true })
  modelAccuracy?: number | null

  @Field(() => Int)
  critical: number

  @Field(() => Int)
  deltaCount: number

  @Field(() => Float)
  projectedCost: number

  @Field(() => Float)
  totalImpactCost: number

  @Field(() => String)
  currency: string

  @Field(() => Date)
  referenceDate: Date
}

