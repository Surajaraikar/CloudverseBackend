import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class CreateEventInput {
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
  expectedImpact?: string

  @Field(() => String, { nullable: true })
  expectedServices?: string

  @Field(() => String, { nullable: true })
  criticality?: string

  @Field(() => Number, { nullable: true })
  eventImpact?: number

  @Field(() => Number, { nullable: true })
  confidence?: number

  @Field(() => String, { nullable: true })
  owner?: string

  @Field(() => String, { nullable: true })
  comments?: string

  @Field(() => [String], { nullable: true })
  linkedPredictiveAnomaly?: string[]

  @Field(() => Boolean, { nullable: true })
  marked?: boolean
}
