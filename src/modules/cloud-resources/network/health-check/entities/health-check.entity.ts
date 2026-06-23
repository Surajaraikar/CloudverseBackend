import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class HealthCheck {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
