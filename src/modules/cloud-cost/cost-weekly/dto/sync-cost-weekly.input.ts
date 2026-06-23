import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class SyncCostWeeklyInput {
  @Field(() => Int)
  integrationId: number
}
