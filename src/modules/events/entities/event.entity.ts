import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CostDailyByTenantPredEntity } from '@modules/cloud-cost/cost-daily/entities/cost-daily-by-tenant-pred.entity'

@ObjectType()
export class EventEntity {
  @Field(() => Int)
  id!: number

  @Field(() => Int)
  orgId!: number

  @Field(() => String, { nullable: true })
  eventId?: string

  @Field(() => String)
  eventName!: string

  @Field(() => String)
  serviceName!: string

  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => [String], { nullable: true })
  scope?: string[]

  @Field(() => Date, { nullable: true })
  startDate?: Date

  @Field(() => Date, { nullable: true })
  endDate?: Date

  @Field(() => String, { nullable: true })
  expectedDirection?: string

  @Field(() => String, { nullable: true })
  expectedCost?: string

  @Field(() => String, { nullable: true })
  expectedServices?: string

  @Field(() => String, { nullable: true })
  criticality?: string

  @Field(() => Float, { nullable: true })
  eventImpact?: number

  @Field(() => Float, { nullable: true })
  confidence?: number

  @Field(() => String, { nullable: true })
  owner?: string

  @Field(() => String, { nullable: true })
  comments?: string

  @Field(() => [String], { nullable: true })
  linkedPredictiveAnomaly?: string[]

  @Field(() => [CostDailyByTenantPredEntity], { nullable: true })
  linkedPredictiveAnomalies?: CostDailyByTenantPredEntity[]

  @Field(() => Boolean, { nullable: true })
  marked?: boolean

  @Field(() => Date)
  createdAt!: Date

  @Field(() => Date)
  updatedAt!: Date
}
