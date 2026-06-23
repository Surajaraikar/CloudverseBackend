import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class NetworkInterface {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
