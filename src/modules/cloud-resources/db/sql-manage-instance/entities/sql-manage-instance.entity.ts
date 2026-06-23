import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class SqlManageInstance {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
