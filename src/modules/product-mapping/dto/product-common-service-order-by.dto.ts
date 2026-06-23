import { Field, InputType } from '@nestjs/graphql'
import { IsEnum, IsOptional } from 'class-validator'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'

@InputType()
export class ProductCommonServiceOrderByDto {
  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  name?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  costAllocation?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  numberOfServices?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  compute?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  storage?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  network?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  paas?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  rest?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  totalCost?: SortOrder
}
