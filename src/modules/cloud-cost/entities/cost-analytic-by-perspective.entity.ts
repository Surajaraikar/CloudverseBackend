import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { Field, ObjectType, Float, Int } from '@nestjs/graphql'
import { IsInt, IsOptional, IsPositive, IsString } from 'class-validator'

@ObjectType()
export class CostAnalyticByPerspectiveEntity {
  @IsInt()
  @IsPositive()
  @Field(() => Int)
  id: number

  @IsString()
  @Field(() => String)
  name: string

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  category?: string

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  logo?: string

  @IsString()
  @Field(() => String)
  type: string

  @Field(() => Float)
  prevCost: number

  @Field(() => Float)
  totalCost: number

  @Field(() => Float)
  productCost: number

  @Field(() => Float)
  commonServiceCost: number

  @Field(() => Float)
  costDiff: number
}

@ObjectType()
export class PaginatedCostAnalyticByPerspective extends PaginatedAbstraction(
  CostAnalyticByPerspectiveEntity,
) {}
