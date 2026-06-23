import {
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator'
import { Field, InputType, Int, registerEnumType } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { PaginationConstant } from '@common/constants/pagination.constant'

export enum AllocationType {
  SAVINGS = 'SAVINGS',
  CREDIT_DISCOUNT = 'CREDIT_DISCOUNT',
  COMMON_COST = 'COMMON_COST',
}

@InputType()
export class FinancialAllocationOrderBy {
  @Field(() => SortOrder, { nullable: true })
  name?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  type?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  cost?: SortOrder
}

@InputType()
export class FindManyFinancialAllocationInput {
  @Field(() => Int)
  @IsNumber()
  perspectiveId: number

  @Field(() => DateRange)
  period: DateRange

  @Field(() => [AllocationType], { nullable: true })
  @IsOptional()
  types?: [AllocationType]

  @IsOptional()
  @Field(() => String, { nullable: true })
  @IsString()
  search?: string

  @IsInt()
  @Min(0)
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @IsPositive()
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @ValidateNested()
  @Field(() => FinancialAllocationOrderBy, {
    defaultValue: {
      name: SortOrder.asc,
    } as unknown as FinancialAllocationOrderBy,
  })
  order: FinancialAllocationOrderBy
}

registerEnumType(AllocationType, {
  name: 'AllocationType',
})

registerEnumType(FinancialAllocationOrderBy, {
  name: 'FinancialAllocationOrderBy',
})
