import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class SpotInstance {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
