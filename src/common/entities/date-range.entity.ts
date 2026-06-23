import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class DateRange {
  @Field(() => Date)
  from: Date

  @Field(() => Date)
  to: Date
}
