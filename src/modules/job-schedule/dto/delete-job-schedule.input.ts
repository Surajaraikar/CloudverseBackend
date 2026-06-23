import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class DeleteJobScheduleInput {
  @Field(() => Int)
  id: number
}
