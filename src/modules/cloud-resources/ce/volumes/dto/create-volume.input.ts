import { InputType, Int, Field } from '@nestjs/graphql'

@InputType()
export class CreateVolumeInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
