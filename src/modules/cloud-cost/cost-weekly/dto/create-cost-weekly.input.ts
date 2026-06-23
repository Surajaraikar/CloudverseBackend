import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateCostWeeklyInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
