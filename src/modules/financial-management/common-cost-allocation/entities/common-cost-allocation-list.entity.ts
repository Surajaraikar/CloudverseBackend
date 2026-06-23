import { Field, ObjectType, Float, Int } from '@nestjs/graphql'
import { CostAllocationType } from '../dto/create-common-cost-allocation.input'

@ObjectType()
export class CommonCostAllocationEntity {
  @Field(() => Int)
  commonServiceId: number

  @Field(() => String)
  name: string

  @Field(() => Float)
  cost: number

  @Field(() => CostAllocationType)
  type: CostAllocationType

  @Field(() => Boolean, { nullable: true })
  isApplied: boolean
}

@ObjectType()
export class CommonCostAllocationListEntity {
  @Field(() => [CommonCostAllocationEntity])
  commonServiceAllocationList: CommonCostAllocationEntity[]
}
