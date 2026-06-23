import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateCostQuarterlyInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
