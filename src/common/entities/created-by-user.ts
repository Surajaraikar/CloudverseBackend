import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CreatedByUser {
  @Field(() => String, { nullable: false })
  email?: string

  @Field(() => String, { nullable: false })
  name?: string
}
