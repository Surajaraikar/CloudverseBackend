import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class NodeCardOverviewEntity {
  @Field(() => String, { nullable: true })
  label: string

  @Field(() => String, { nullable: true })
  displayName: string

  @Field(() => Number, { nullable: true })
  value: number
}

@ObjectType()
export class NodeCostOverviewEntity {
  @Field(() => String, { nullable: true })
  label: string

  @Field(() => String, { nullable: true })
  displayName: string

  @Field(() => Number, { nullable: true })
  value: number
}
