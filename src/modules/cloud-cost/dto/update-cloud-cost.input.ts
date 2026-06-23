import { CreateCloudCostInput } from './create-cloud-cost.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateCloudCostInput extends PartialType(CreateCloudCostInput) {
  @Field(() => Int)
  id: number
}
