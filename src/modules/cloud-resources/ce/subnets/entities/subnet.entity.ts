import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class Subnet {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
