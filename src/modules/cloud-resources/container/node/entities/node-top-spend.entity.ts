import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class NodeTopSpendEntity {
  @Field(() => String, { nullable: true })
  name: string

  @Field(() => Number, { nullable: true })
  cost: number
}
