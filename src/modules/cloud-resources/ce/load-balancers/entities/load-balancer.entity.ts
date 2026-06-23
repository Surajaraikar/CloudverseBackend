import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class LoadBalancer {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
