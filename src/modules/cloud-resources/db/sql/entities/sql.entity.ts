import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class Sql {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
