import { ArgsType, Field } from '@nestjs/graphql'
import {
  IsDate,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator'
import { LookerReportFrequencyInput } from './looker-report-frequency.input'
import { LookerReportFileType } from '../enums/looker-reports.enums'

@ArgsType()
export class CreateLookerDashboardScheduleInput {
  @Field(() => String, { nullable: false })
  @IsString()
  id: string

  @Field(() => LookerReportFrequencyInput, { nullable: true })
  @IsOptional()
  @ValidateNested()
  frequency?: LookerReportFrequencyInput

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  expiryDate?: Date

  @Field(() => [String], { nullable: true })
  @IsEmail({}, { each: true })
  @IsOptional()
  emails?: string[]

  @Field(() => LookerReportFileType, { nullable: false })
  @IsEnum(LookerReportFileType)
  type: LookerReportFileType
}
