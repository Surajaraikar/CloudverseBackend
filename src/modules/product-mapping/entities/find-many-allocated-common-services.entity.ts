import { Field, Int, ObjectType, Float } from '@nestjs/graphql'
import { CostAllocationType } from '@modules/financial-management/common-cost-allocation/dto/create-common-cost-allocation.input'

@ObjectType()
export class FindManyAllocatedCommonServicesEntity {
  @Field(() => Int)
  id: number

  // name
  @Field(() => String)
  name: string

  @Field(() => CostAllocationType, { nullable: true })
  type: CostAllocationType

  @Field(() => Float, { nullable: true })
  allocatedCost: number
}
