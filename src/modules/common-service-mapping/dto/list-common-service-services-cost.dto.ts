import { ArgsType, Field, Int } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'

@ArgsType()
export class ListCommonServiceServicesCost {
  @Field(() => Int)
  commonServiceId: number

  @Field(() => DateRange)
  dateRange: DateRange
}
