import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EventLinkEntity {
  @Field(() => Int)
  id!: number

  @Field(() => String, { nullable: true })
  eventId?: string

  @Field(() => String, { nullable: true })
  eventName?: string

  @Field(() => String, { nullable: true })
  serviceName?: string

  @Field(() => Date, { nullable: true })
  startDate?: Date

  @Field(() => Date, { nullable: true })
  endDate?: Date
}
