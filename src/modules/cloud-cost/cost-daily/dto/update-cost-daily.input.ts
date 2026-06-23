import { CreateCostDailyInput } from './create-cost-daily.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateCostDailyInput extends PartialType(CreateCostDailyInput) {
  @Field(() => Int)
  id: number
}
