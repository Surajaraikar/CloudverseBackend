import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class UserInfoEntity {
  @Field(() => Int, { nullable: true })
  id: number

  @Field(() => Int, { nullable: true })
  userId: number

  @Field(() => String, { nullable: true })
  name: string

  @Field(() => String, { nullable: true })
  firstName: string

  @Field(() => String, { nullable: true })
  lastName: string

  @Field(() => String, { nullable: true })
  email: string

  @Field(() => Boolean, { nullable: true })
  isDeleted: boolean
}
