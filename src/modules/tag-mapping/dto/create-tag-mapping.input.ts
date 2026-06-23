import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateTagMappingInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
