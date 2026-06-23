import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class GenReportScheduleInput {
  @Field(() => Int, { nullable: false })
  reportInstanceId!: number
}
