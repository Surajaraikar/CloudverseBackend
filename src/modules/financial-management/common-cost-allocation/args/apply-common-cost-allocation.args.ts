import { ArgsType, Field } from '@nestjs/graphql'
import { ApplyCommonCostAllocationInput } from '../dto/apply-common-cost-allocation.input'

@ArgsType()
export class ApplyCommonCostAllocationArgs {
  @Field(() => ApplyCommonCostAllocationInput)
  applyCommonCostAllocationInput: ApplyCommonCostAllocationInput
}
