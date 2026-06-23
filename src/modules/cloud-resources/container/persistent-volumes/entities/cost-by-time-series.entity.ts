import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CostByTimeSeriesEntity {
  @Field(() => Float)
  trueCost: number

  @Field(() => Float)
  onDemandCost: number

  @Field(() => Date)
  month: Date
}
