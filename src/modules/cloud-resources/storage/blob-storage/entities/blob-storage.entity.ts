import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class BlobStorage {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
