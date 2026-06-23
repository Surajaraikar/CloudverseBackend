import { Field, Int, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ReservationDetailEntity {
  @Field(() => Int)
  id: number

  @Field(() => String, { nullable: true })
  subscriptionId?: string

  @Field(() => String, { nullable: true })
  accountId?: string

  @Field(() => String, { nullable: true })
  accountName?: string

  @Field(() => Date, { nullable: true })
  startDate?: Date

  @Field(() => Date, { nullable: true })
  endDate?: Date

  @Field(() => Int, { nullable: true })
  numberOfInstances?: number

  @Field(() => String, { nullable: true })
  region?: string

  @Field(() => String, { nullable: true })
  platform?: string

  @Field(() => String, { nullable: true })
  tenancy?: string

  @Field(() => String, { nullable: true })
  paymentType?: string

  @Field(() => String, { nullable: true })
  offeringType?: string

  @Field(() => String, { nullable: true })
  reservationId?: string

  @Field(() => Float, { nullable: true })
  hoursPurchased?: number

  @Field(() => Float, { nullable: true })
  potentialSavings?: number

  @Field(() => Float, { nullable: true })
  upfrontFee?: number

  @Field(() => Float, { nullable: true })
  hoursUsed?: number

  @Field(() => Float, { nullable: true })
  hoursUnused?: number

  @Field(() => Float, { nullable: true })
  costForUnusedHours?: number

  @Field(() => String, { nullable: true })
  status?: string
}
