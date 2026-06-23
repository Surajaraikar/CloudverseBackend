import { Field, ArgsType, Int } from '@nestjs/graphql'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'
import { IsEnum } from 'class-validator'

@ArgsType()
export class CommonServiceSpendAndSavingDto {
  @Field(() => Int, { nullable: false })
  commonServiceId: number

  @IsEnum(CostGranularityEnum)
  @Field(() => CostGranularityEnum, {
    defaultValue: CostGranularityEnum.DAILY,
  })
  frequency: CostGranularityEnum

  @Field(() => Date, { nullable: true })
  endDate?: Date

  @Field(() => Date, { nullable: true })
  startDate?: Date
}
