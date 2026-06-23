import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class FindallJobSchedulesInput {
  @Field(() => Int)
  integrationId: number
}
