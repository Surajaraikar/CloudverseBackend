import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class DepartmentOutput {
  @Field(() => Number)
  id: number

  @Field(() => String)
  name: string
}
