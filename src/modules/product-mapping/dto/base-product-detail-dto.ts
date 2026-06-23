import { ArgsType, Field, Int } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'

@ArgsType()
export class BaseProductDetailDto {
  @Field(() => Int)
  id: number

  @Field(() => DateRange)
  period: DateRange
}
