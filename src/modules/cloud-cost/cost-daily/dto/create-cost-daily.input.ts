import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateCostDailyInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
