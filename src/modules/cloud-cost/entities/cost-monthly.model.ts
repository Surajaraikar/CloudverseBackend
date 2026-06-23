import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CostMonthlyModel {
  @Field(() => Float, { nullable: true })
  value?: number

  @Field(() => Date, { nullable: true })
  date?: Date
}
