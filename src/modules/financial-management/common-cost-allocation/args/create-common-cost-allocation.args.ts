import { ArgsType, Field } from '@nestjs/graphql'
import { CreateCommonCostAllocationInput } from '../dto/create-common-cost-allocation.input'

@ArgsType()
export class CreateCommonCostAllocationArgs {
  @Field(() => CreateCommonCostAllocationInput)
  createCommonCostAllocationInput: CreateCommonCostAllocationInput
}
