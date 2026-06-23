import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AggregateCostMonthlyOutput {
  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => String, { nullable: true })
  region?: string

  @Field(() => Date)
  date: Date

  @Field(() => Float)
  amountInUsd: number
}
