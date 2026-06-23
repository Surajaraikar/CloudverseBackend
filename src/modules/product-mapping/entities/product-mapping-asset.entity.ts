import { CloudProvider } from '@prisma/client'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { IsOptional } from 'class-validator'

@ObjectType()
export class ProductAssetEntity {
  @Field(() => Int, { nullable: true })
  id: number

  @Field(() => String, { nullable: true })
  name: string

  cid?: string
  date?: Date
  startDate?: Date

  @Field(() => String, { nullable: true })
  provider?: CloudProvider

  @Field(() => String, { nullable: true })
  account?: string

  @Field(() => String, { nullable: true })
  category?: string

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  percentValue?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  usageQuantity?: number

  @Field(() => String, { nullable: true })
  usageUnit?: string

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  onDemandCost?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  trueCost?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  savingsApplied?: number

  @IsOptional()
  @Field(() => String, { nullable: true })
  region?: string
}

@ObjectType()
export class PaginatedProductAssetEntity extends PaginatedAbstraction(
  ProductAssetEntity,
) {}
