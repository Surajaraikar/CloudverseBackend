import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class MutationMessageOutput {
  @Field(() => String)
  message: string
}
