import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateRegionInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
