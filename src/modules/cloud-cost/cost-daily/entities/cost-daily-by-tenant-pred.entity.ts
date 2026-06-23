import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CostDailyByTenantPredEntity {
  @Field(() => Int)
  id!: number

  @Field(() => Int)
  orgId!: number

  @Field(() => Float, { nullable: true })
  predictedCostInUsd: number

  @Field(() => Float, { nullable: true })
  standardDeviation: number

  @Field(() => Float, { nullable: true })
  lowerControlLimit: number

  @Field(() => Float, { nullable: true })
  upperControlLimit: number

  @Field(() => Boolean, { nullable: true })
  isAnomaly: boolean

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
  sampleSize: number

  @Field(() => Float, { nullable: true })
  averageInUsd: number

  @Field(() => Date)
  createdAt!: Date

  @Field(() => Date)
  updatedAt!: Date
}
