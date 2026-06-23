import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class TriggerJobScheduleInput {
  @Field(() => Int)
  id: number
}
