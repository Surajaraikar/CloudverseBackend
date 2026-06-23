import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class Region {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
