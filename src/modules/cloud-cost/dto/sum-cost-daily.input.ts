import { Field, InputType } from '@nestjs/graphql'

import { DateRange } from '@common/entities/date-range.entity'

@InputType()
export class SumCostDailyInput {
  @Field(() => DateRange, { nullable: true })
  period?: DateRange
}
