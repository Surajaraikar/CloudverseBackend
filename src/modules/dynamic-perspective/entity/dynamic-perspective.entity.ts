import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class DynamicPerspective {
  @Field(() => Int)
  id: number

  @Field(() => Int)
  level: number

  @Field(() => String)
  name: string

  @Field(() => String)
  type: 'org' | 'entity'
}
