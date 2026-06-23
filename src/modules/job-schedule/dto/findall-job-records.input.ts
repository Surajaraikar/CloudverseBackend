import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class FindAllJobRecordsInput {
  @Field(() => Int)
  integrationId: number
}
