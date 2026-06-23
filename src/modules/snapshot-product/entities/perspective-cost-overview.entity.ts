import { DateRange } from '@common/entities/date-range.entity'
import { ObjectType, Field, Float } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
export class GetPerspectiveCostOverviewEntity {
  @Field(() => Float)
  currentCost: number

  @Field(() => Float)
  prevCost: number

  @Field(() => String)
  currency: string

  @Field(() => GraphQLJSON, { nullable: true })
  prevPeriod?: DateRange
}
