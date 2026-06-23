import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class CostMonthly {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number
}
