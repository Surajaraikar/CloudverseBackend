import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class EventsFilterInput {
  @Field(() => Date, { nullable: true })
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  toDate?: Date

  @Field(() => String, { nullable: true })
  eventName?: string

  @Field(() => String, { nullable: true })
  serviceName?: string

  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => String, { nullable: true })
  type?: string
}
