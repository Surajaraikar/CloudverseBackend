import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EventCountByWeekEntity {
  @Field(() => Date)
  weekStart!: Date

  @Field(() => Int)
  count!: number
}
