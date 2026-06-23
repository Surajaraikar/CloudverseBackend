import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ReservationSummaryEntity {
  @Field(() => Float)
  effectiveReservationCost: number

  @Field(() => Float)
  onDemandCost: number

  @Field(() => Float)
  averageCoverage: number

  @Field(() => Float)
  usageCost: number

  @Field(() => Float)
  unUsageCost: number
}
