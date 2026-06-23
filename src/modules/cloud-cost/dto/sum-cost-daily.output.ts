import GraphQLJSON from 'graphql-type-json'
import { Field, Float, ObjectType } from '@nestjs/graphql'

import { DateRange } from '@common/entities/date-range.entity'

@ObjectType()
export class SumCostDailyOutput {
  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfCurrent?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfLastMonth?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  forecast?: number

  @Field(() => GraphQLJSON, { nullable: true })
  prevPeriod?: DateRange
}
