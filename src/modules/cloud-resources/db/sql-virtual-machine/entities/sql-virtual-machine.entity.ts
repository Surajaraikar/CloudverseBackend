import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class SqlVirtualMachine {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
