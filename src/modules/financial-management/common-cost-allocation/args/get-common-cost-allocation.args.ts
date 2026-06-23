import { ArgsType, Field } from '@nestjs/graphql'
import { GetCommonCostAllocationInput } from '../dto/get-common-cost-allocation.input'

@ArgsType()
export class GetCommonCostAllocationArgs {
  @Field(() => GetCommonCostAllocationInput)
  getCommonCostAllocationInput: GetCommonCostAllocationInput
}
