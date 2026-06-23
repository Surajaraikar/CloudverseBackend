import { Field, ArgsType, Int } from '@nestjs/graphql'
import { IsEnum, IsInt, IsPositive, ValidateNested } from 'class-validator'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'
import { DateRange } from '@common/entities/date-range.entity'

@ArgsType()
export class ProductSpendAndSavingDto {
  @IsPositive()
  @IsInt()
  @Field(() => Int)
  productId: number

  @IsEnum(CostGranularityEnum)
  @Field(() => CostGranularityEnum, {
    defaultValue: CostGranularityEnum.DAILY,
  })
  granularity: CostGranularityEnum

  @ValidateNested()
  @Field(() => DateRange)
  period: DateRange
}
