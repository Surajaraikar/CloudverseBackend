import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ForecastRangeTimeOutput {
  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfCurrent: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfLastMonth: number
}
