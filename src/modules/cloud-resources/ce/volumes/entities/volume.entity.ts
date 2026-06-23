import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class Volume {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
