import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AggregateCostWeeklyOutput {
  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => String, { nullable: true })
  region?: string

  @Field(() => Date)
  startDate: Date

  @Field(() => Date)
  endDate: Date

  @Field(() => Int)
  weekOfYear: number

  @Field(() => Int)
  year: number

  @Field(() => Float)
  amountInUsd: number
}
