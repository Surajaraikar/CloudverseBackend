import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class HostedZone {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
