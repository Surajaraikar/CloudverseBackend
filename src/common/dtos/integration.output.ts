import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class IntegrationOutput {
  @Field(() => Number)
  id: number

  @Field(() => String)
  name: string
}
