import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class JobOutput {
  @Field(() => String)
  message: string
}
