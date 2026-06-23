import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PVCostByTimeSeriesEntity {
  @Field(() => String)
  type: string

  @Field(() => String)
  label: string

  @Field(() => Float)
  value: number

  @Field(() => Date, { nullable: true })
  date?: Date | string
}
