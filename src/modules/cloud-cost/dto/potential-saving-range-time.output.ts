import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PotentialSavingRangeTimeOutput {
  @Field(() => String, { nullable: true })
  label: string

  @Field(() => Date, { nullable: true })
  date: Date

  @Field(() => Float, { nullable: true })
  total: number
}
