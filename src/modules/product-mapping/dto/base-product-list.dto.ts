import { ArgsType, Field, Int } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { IsInt, IsOptional, IsPositive, ValidateNested } from 'class-validator'

@ArgsType()
export class BaseProductListDto {
  @IsInt({ each: true })
  @IsOptional()
  @IsPositive({ each: true })
  @Field(() => [Int], { nullable: true })
  ids?: number[]

  @ValidateNested()
  @Field(() => DateRange)
  period: DateRange
}
