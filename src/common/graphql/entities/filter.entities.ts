import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
class TypeFilter {
  @Field(() => String, { nullable: true })
  name: string
}

@ObjectType()
class ObjectFilter {
  @Field(() => String, { nullable: true })
  label: string

  @Field(() => String, { nullable: true })
  value: string
}

@ObjectType()
export class FilterEntities {
  @Field(() => TypeFilter, { nullable: true })
  type: TypeFilter

  @Field(() => [ObjectFilter], { nullable: true })
  data: Array<ObjectFilter>
}
