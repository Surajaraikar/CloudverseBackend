import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { EventLinkEntity } from './event-link.entity'

@ObjectType()
export class PredictiveTenantAnomalyWithEventsEntity {
  @Field(() => Int)
  id!: number

  @Field(() => Int)
  orgId!: number

  @Field(() => Float, { nullable: true })
  predictedCostInUsd?: number | null

  @Field(() => Float, { nullable: true })
  standardDeviation?: number | null

  @Field(() => Float, { nullable: true })
  lowerControlLimit?: number | null

  @Field(() => Float, { nullable: true })
  upperControlLimit?: number | null

  @Field(() => Boolean, { nullable: true })
  isAnomaly?: boolean | null

  @Field(() => String, { nullable: true })
  anomalyType?: string | null

  @Field(() => String, { nullable: true })
  criticality?: string | null

  @Field(() => String, { nullable: true })
  anomalyName?: string | null

  @Field(() => Int, { nullable: true })
  confidenceScore?: number | null

  @Field(() => Float, { nullable: true })
  expectedImpact?: number | null

  @Field(() => Float, { nullable: true })
  expectedImpactPercent?: number | null

  @Field(() => Date)
  date!: Date

  @Field(() => Int, { nullable: true })
  sampleSize?: number | null

  @Field(() => Float, { nullable: true })
  averageInUsd?: number | null

  @Field(() => Date)
  createdAt!: Date

  @Field(() => Date)
  updatedAt!: Date

  @Field(() => Boolean)
  isLinked!: boolean

  @Field(() => [EventLinkEntity])
  linkedEvents!: EventLinkEntity[]
}
