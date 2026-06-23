import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class RdsInstance {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
