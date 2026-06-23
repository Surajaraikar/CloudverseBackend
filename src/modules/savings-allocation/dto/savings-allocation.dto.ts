import { ArgsType, Field } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { ValidateNested } from 'class-validator'

@ArgsType()
export class SavingsAllocationArg {
  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange
}
