import { DateRange } from '@common/entities/date-range.entity'
import { ArgsType, Field } from '@nestjs/graphql'
import { ReportGranularityType } from '@prisma/client'
import { ValidateNested, IsEnum } from 'class-validator'
import { SavingsPlanFilter } from './savings-plan-summary.dto'

@ArgsType()
export class SavingsPlanOvertimeArg {
  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange

  @Field(() => ReportGranularityType, {
    defaultValue: ReportGranularityType.MONTHLY,
  })
  @IsEnum(ReportGranularityType)
  granularity: ReportGranularityType

  @Field(() => SavingsPlanFilter, { nullable: true })
  filter?: SavingsPlanFilter
}
