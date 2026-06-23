import { DateRange } from '@common/entities/date-range.entity'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { ValidateNested, IsPositive } from 'class-validator'

@ArgsType()
export class SavingsPlanFindOneArg {
  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange

  @Field(() => Int)
  @IsPositive()
  id: number
}
