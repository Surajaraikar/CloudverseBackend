import { IsNumber, IsOptional, ValidateNested } from 'class-validator'
import { Field, Int } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { LineItemFilter, LineItemOrderBy } from './find-many-line-item-input'
import { SortOrder } from '../../../@generated/prisma-nestjs-graphql/prisma/sort-order.enum'

export class PerspectiveRulesInput {
  @Field(() => DateRange)
  period: DateRange

  @Field(() => LineItemFilter, { nullable: true })
  @IsOptional()
  filter?: LineItemFilter

  // @ValidateNested()
  @IsOptional()
  @Field(() => LineItemOrderBy, {
    nullable: true,
  })
  order?: LineItemOrderBy
}
