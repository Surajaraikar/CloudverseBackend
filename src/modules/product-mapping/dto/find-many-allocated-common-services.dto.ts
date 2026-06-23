import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

import { DateRange } from '@common/entities/date-range.entity'

@ArgsType()
export class FindManyAllocatedCommonServicesDto {
  @Field(() => Int, { nullable: true })
  productId?: number

  @Field(() => DateRange, { nullable: true })
  @IsOptional()
  period?: DateRange
}
