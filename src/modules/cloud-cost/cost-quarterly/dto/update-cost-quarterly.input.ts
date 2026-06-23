import { CreateCostQuarterlyInput } from './create-cost-quarterly.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateCostQuarterlyInput extends PartialType(
  CreateCostQuarterlyInput,
) {
  @Field(() => Int)
  id: number
}
