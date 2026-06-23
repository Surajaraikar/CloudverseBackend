import { CreateCostWeeklyInput } from './create-cost-weekly.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateCostWeeklyInput extends PartialType(CreateCostWeeklyInput) {
  @Field(() => Int)
  id: number
}
