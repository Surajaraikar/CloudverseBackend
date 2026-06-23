import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class SpendOvertimeEntity {
  @Field(() => Date)
  date: Date

  @Field(() => Float)
  value: number
}
