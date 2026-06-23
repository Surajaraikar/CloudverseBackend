import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class DataShare {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
