import { Field, ObjectType, Float } from '@nestjs/graphql'

@ObjectType()
export class PerspectivesOverviewCardsEntity {
  @Field(() => Float)
  totalNumber: number

  @Field(() => Float)
  diffTotalNumber: number

  @Field(() => Float)
  avgDailySpend: number

  @Field(() => Float)
  diffAvgDailySpend: number

  @Field(() => Float)
  lastMonthSpend: number

  @Field(() => Float)
  currentMonthMtdSpend: number

  @Field(() => Float)
  diffMtdSpend: number

  @Field(() => Float, { nullable: true })
  currentMonthForecast: number

  @Field(() => Float, { nullable: true })
  diffForecast: number
}
