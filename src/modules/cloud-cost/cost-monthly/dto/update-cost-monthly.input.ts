import { CreateCostMonthlyInput } from './create-cost-monthly.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateCostMonthlyInput extends PartialType(
  CreateCostMonthlyInput,
) {
  @Field(() => Int)
  id: number
}
