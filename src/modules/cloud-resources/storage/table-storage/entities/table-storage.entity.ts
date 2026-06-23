import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class TableStorage {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
