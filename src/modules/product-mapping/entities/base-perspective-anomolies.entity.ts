import { Field, ObjectType, Int } from '@nestjs/graphql'

@ObjectType()
export class BasePerspectiveAnomaliesEntity {
  @Field(() => Int, {
    nullable: false,
  })
  id: number

  @Field(() => String, {
    nullable: false,
  })
  name: string

  @Field(() => Int, {
    nullable: false,
  })
  count: number
}
