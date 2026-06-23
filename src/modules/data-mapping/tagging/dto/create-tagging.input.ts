import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateTaggingInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
