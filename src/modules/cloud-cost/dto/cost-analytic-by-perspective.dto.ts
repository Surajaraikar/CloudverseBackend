import {
  ArgsType,
  Field,
  InputType,
  Int,
  registerEnumType,
} from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator'
import { Type } from 'class-transformer'

enum CostAnalyticByPerspectiveOrderField {
  name = 'name',
  category = 'category',
  productCost = 'productCost',
  commonServiceCost = 'commonServiceCost',
  totalCost = 'totalCost',
  prevCost = 'prevCost',
}

registerEnumType(CostAnalyticByPerspectiveOrderField, {
  name: 'CostAnalyticByPerspectiveOrderField',
  description: '',
})

@InputType()
class CostAnalyticByPerspectiveOrderBy {
  @IsEnum(CostAnalyticByPerspectiveOrderField)
  @Field(() => CostAnalyticByPerspectiveOrderField, {
    defaultValue: CostAnalyticByPerspectiveOrderField.totalCost,
  })
  field: CostAnalyticByPerspectiveOrderField

  @IsEnum(SortOrder)
  @Field(() => SortOrder, {
    defaultValue: SortOrder.desc,
  })
  direction: SortOrder
}

@ArgsType()
export class CostAnalyticByPerspectiveArgs {
  @Type(() => CostAnalyticByPerspectiveOrderBy)
  @Field(() => CostAnalyticByPerspectiveOrderBy, {
    defaultValue: {
      field: CostAnalyticByPerspectiveOrderField.totalCost,
      direction: SortOrder.desc,
    },
  })
  orderBy: CostAnalyticByPerspectiveOrderBy

  @IsInt({ each: true })
  @Field(() => [Int], { defaultValue: [] })
  categoryIds: number[]

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  name?: string

  @Type(() => DateRange)
  @Field(() => DateRange)
  period: DateRange

  @IsPositive()
  @Field(() => Int, { defaultValue: 10 })
  take: number

  @IsInt()
  @Field(() => Int, { defaultValue: 0 })
  skip: number

  @IsBoolean()
  @Field(() => Boolean, { defaultValue: false })
  isFetchAll: boolean
}
