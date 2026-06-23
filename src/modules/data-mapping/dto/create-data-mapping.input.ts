import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateDataMappingInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
