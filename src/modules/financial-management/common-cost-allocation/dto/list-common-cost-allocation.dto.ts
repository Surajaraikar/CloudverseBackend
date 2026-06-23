import { ArgsType, Field } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'
import { DateRange } from '@common/entities/date-range.entity'

@ArgsType()
export class ListCommonCostAllocationDto {
  @Field(() => DateRange, { nullable: true })
  @IsOptional()
  period?: DateRange
}
