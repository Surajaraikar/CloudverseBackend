import {
  IsInt,
  IsOptional,
  IsPositive,
  Min,
  ValidateNested,
} from 'class-validator'
import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { DateRange } from '@common/entities/date-range.entity'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { PaginationConstant } from '@common/constants/pagination.constant'

@InputType()
export class ProductAssetOrderBy {
  @Field(() => SortOrder, { nullable: true })
  id?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  name?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  provider?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  account?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  category?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  percentValue?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  usageQuantity?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  usageUnit?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  onDemandCost?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  trueCost?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  savingsApplied?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  region?: SortOrder
}

@InputType()
export class ProductAssetFilter {
  @Field(() => String, { nullable: true })
  name?: string
}

@ArgsType()
export class FindManyProductAssetDto {
  @Field(() => Int)
  @IsPositive()
  productId: number

  @IsInt()
  @IsPositive()
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @IsInt()
  @Min(0)
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @IsOptional()
  @ValidateNested()
  @Type(() => ProductAssetOrderBy)
  @Field(() => ProductAssetOrderBy, {
    defaultValue: { name: SortOrder.asc } as ProductAssetOrderBy,
  })
  order: ProductAssetOrderBy

  @IsOptional()
  @ValidateNested()
  @Type(() => ProductAssetFilter)
  @Field(() => ProductAssetFilter, {
    nullable: true,
  })
  filter?: ProductAssetFilter

  @Type(() => DateRange)
  @ValidateNested()
  @Field(() => DateRange)
  @IsOptional()
  period: DateRange
}
