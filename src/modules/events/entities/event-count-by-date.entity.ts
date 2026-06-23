import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EventCountByDateEntity {
  @Field(() => Date)
  date!: Date

  @Field(() => Int)
  count!: number
}
