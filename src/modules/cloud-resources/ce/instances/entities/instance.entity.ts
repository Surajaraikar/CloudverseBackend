import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class Instance {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
