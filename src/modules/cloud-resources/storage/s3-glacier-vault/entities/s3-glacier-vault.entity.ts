import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class S3GlacierVault {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
