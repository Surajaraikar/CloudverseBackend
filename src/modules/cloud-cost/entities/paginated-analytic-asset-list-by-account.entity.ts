import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { Field, ObjectType, Float, Int } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'

@ObjectType()
export class AnalyticAssetListByAccount {
  @IsOptional()
  @Field(() => Int, { nullable: true })
  id?: number

  @IsOptional()
  @Field(() => String, { nullable: true })
  name?: string

  @IsOptional()
  @Field(() => String, { nullable: true })
  subCategory?: string

  @IsOptional()
  @Field(() => Float, { nullable: true })
  previousCost?: number

  @IsOptional()
  @Field(() => Float, { nullable: true })
  currentCost?: number

  @IsOptional()
  @Field(() => Float, { nullable: true })
  differentCost?: number
}

@ObjectType()
export class PaginatedAnalyticAssetListByAccount extends PaginatedAbstraction(
  AnalyticAssetListByAccount,
) {}
