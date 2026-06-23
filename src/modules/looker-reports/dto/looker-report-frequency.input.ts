import { Field, InputType, ObjectType } from '@nestjs/graphql'
import { IsEnum, IsIn, IsOptional, ValidateNested } from 'class-validator'
import _ from 'lodash'
import { LookerReportFrequency } from '../enums/looker-reports.enums'

@InputType('LookerReportFrequencyTimingInput')
@ObjectType('LookerReportFrequencyTimingEntity')
export class LookerReportFrequencyTimingInput {
  // This field is used for both WEEKLY and MONTHLY report frequency extra information.
  @Field(() => Number, { nullable: true })
  @IsOptional()
  @IsIn(_.range(0, 7)) // [0, 1, ..., 6]
  weekdays?: number

  // This field is used for MONTHLY report frequency extra information.
  @Field(() => Number, { nullable: true })
  @IsOptional()
  @IsIn(_.range(1, 32)) // [1, ..., 31]
  days?: number
}

@InputType('LookerReportFrequencyInput')
@ObjectType('LookerReportFrequencyEntity')
export class LookerReportFrequencyInput {
  @Field(() => LookerReportFrequency)
  @IsEnum(LookerReportFrequency)
  value: LookerReportFrequency

  // ? Timing will be empty object '{}' when report frequency value is 'DAILY'. Otherwise, it will be invalid value.
  @Field(() => LookerReportFrequencyTimingInput)
  @ValidateNested()
  timing: LookerReportFrequencyTimingInput
}
