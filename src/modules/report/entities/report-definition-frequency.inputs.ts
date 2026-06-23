import _ from 'lodash'
import { IsEnum, IsIn, IsOptional, ValidateNested } from 'class-validator'
import { Field, InputType, ObjectType } from '@nestjs/graphql'
import { ReportFrequencyEnum } from '@common/enums/report-frequency.enum'
import { ReportFrequencyTimingOrderEnum } from '../enums/report-frequency-timing-order.enum'

@InputType('ReportFrequencyTimingInput')
@ObjectType('ReportFrequencyTimingEntity')
export class ReportFrequencyTimingInput {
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

  // This field is used for MONTHLY report frequency extra information.
  @Field(() => ReportFrequencyTimingOrderEnum, { nullable: true })
  @IsOptional()
  @IsEnum(ReportFrequencyTimingOrderEnum)
  order?: ReportFrequencyTimingOrderEnum
}

@InputType('ReportDefinitionFrequencyInput')
@ObjectType('ReportDefinitionFrequencyEntity')
export class ReportDefinitionFrequencyInput {
  @Field(() => ReportFrequencyEnum)
  value: ReportFrequencyEnum

  // ? Timing will be empty object '{}' when report frequency value is 'DAILY'. Otherwise, it will be invalid value.
  @Field(() => ReportFrequencyTimingInput)
  @ValidateNested()
  timing: ReportFrequencyTimingInput
}
