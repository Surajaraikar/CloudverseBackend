import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class GlobalAddress {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
