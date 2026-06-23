import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateNetworkInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
