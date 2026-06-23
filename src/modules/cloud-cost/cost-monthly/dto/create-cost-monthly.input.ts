import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateCostMonthlyInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
