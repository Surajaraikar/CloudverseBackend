import {
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator'
import {
  Field,
  InputType,
  Int,
  registerEnumType,
  ArgsType,
} from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { PaginationConstant } from '@common/constants/pagination.constant'
import { CloudProvider } from '@prisma/client'
import { ParseIntPipe } from '@nestjs/common'

@InputType()
export class LineItemFilter {
  @Field(() => [String], { nullable: true })
  @IsOptional()
  currency?: [string]

  @Field(() => [String], { nullable: true })
  @IsOptional()
  type?: [string]

  @Field(() => [String], { nullable: true })
  @IsOptional()
  operation?: [string]

  @Field(() => [String], { nullable: true })
  @IsOptional()
  category?: [string]

  @IsOptional()
  @Field(() => String, { nullable: true })
  @IsString()
  search?: string

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  accountIds?: [number]

  @Field(() => [String], { nullable: true })
  @IsOptional()
  providers?: string[]

  @Field(() => [String], { nullable: true })
  @IsOptional()
  region?: string[]

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  tags?: number[]
}

@InputType()
export class LineItemOrderBy {
  @Field(() => [String], { nullable: true })
  id?: [string]

  @Field(() => SortOrder, { nullable: true })
  accountId?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  resourceId?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  serviceName?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  operation?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  type?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  region?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  usageAmount?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  usageUnit?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  rawCost?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  netUnblendedCost?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  currency?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  startDate?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  endDate?: SortOrder
}
@InputType()
export class FindManyLineItemInput {
  @Field(() => Int)
  @IsNumber()
  perspectiveId: number

  @Field(() => DateRange)
  period: DateRange

  @Field(() => LineItemFilter, { nullable: true })
  @IsOptional()
  filter?: LineItemFilter

  @IsInt()
  @Min(0)
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @IsPositive()
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @ValidateNested()
  @Field(() => LineItemOrderBy, {
    defaultValue: {
      id: SortOrder.asc,
    } as unknown as LineItemOrderBy,
  })
  order: LineItemOrderBy
}

@ArgsType()
export class FindManyLineItemQuery {
  @Field(() => Int)
  orgId: number

  @Field(() => Int)
  perspectiveId: number

  @Field(() => DateRange)
  period: DateRange

  @Field(() => LineItemFilter, { nullable: true })
  @IsOptional()
  filter?: LineItemFilter

  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @ValidateNested()
  @Field(() => LineItemOrderBy, {
    defaultValue: {
      id: SortOrder.asc,
    } as unknown as LineItemOrderBy,
  })
  order: LineItemOrderBy
}

@InputType()
export class FindManyLineItemSpendAnalyticsInput {
  @Field(() => DateRange)
  period: DateRange

  @Field(() => String)
  provider: string

  @Field(() => LineItemFilter, { nullable: true })
  @IsOptional()
  filter?: LineItemFilter

  @IsInt()
  @Min(0)
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @IsPositive()
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @ValidateNested()
  @Field(() => LineItemOrderBy, {
    defaultValue: {
      id: SortOrder.asc,
    } as unknown as LineItemOrderBy,
  })
  order: LineItemOrderBy
}

@InputType()
export class FindManyLineItemByTenantInput {
  @Field(() => DateRange)
  period: DateRange

  @Field(() => LineItemFilter, { nullable: true })
  @IsOptional()
  filter?: LineItemFilter

  @IsInt()
  @Min(0)
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @IsPositive()
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @ValidateNested()
  @Field(() => LineItemOrderBy, {
    defaultValue: {
      id: SortOrder.asc,
    } as unknown as LineItemOrderBy,
  })
  order: LineItemOrderBy
}

@InputType()
export class getSummaryFromLineItemInput {
  @Field(() => DateRange)
  period: DateRange

  @Field(() => LineItemFilter, { nullable: true })
  @IsOptional()
  filter?: LineItemFilter
}
@InputType()
export class SpendAnalyticByPerspectiveInput {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  perspectiveId?: number

  @Field(() => DateRange)
  period: DateRange

  @Field(() => LineItemFilter, { nullable: true })
  @IsOptional()
  filter?: LineItemFilter

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  exportAll?: boolean

  @IsInt()
  @Min(0)
  @Field(() => Int, { nullable: true })
  @IsOptional()
  skip?: number

  @IsPositive()
  @Field(() => Int, { nullable: true })
  @IsOptional()
  take?: number
}

registerEnumType(LineItemFilter, {
  name: 'LineItemFilter',
})

registerEnumType(LineItemOrderBy, {
  name: 'LineItemOrderBy',
})
