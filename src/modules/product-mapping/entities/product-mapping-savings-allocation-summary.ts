import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ProductSavingsAllocationDetail {
  @Field(() => Float, { nullable: true })
  savingsAllocated?: number

  @Field(() => Float, { nullable: true })
  creditAllocated?: number

  @Field(() => Float, { nullable: true })
  onDemandCost?: number
}

@ObjectType()
export class ProductSavingsAllocationSummaryEntity {
  @Field(() => ProductSavingsAllocationDetail, { nullable: true })
  current?: ProductSavingsAllocationDetail

  @Field(() => ProductSavingsAllocationDetail, { nullable: true })
  prev?: ProductSavingsAllocationDetail
}
