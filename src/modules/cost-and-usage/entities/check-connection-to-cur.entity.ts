import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CheckConnectionToCurEntity {
  @Field(() => Boolean)
  isSuccess: boolean

  @Field(() => String)
  message: string
}
