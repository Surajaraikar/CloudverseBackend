import { Field, ObjectType } from '@nestjs/graphql'
import { BaseCostAnalyticDetail } from './cost-analytic-detail.entity'
import { DateRange } from '@common/entities/date-range.entity'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
export class CostAnalyticSummary {
  @Field(() => [BaseCostAnalyticDetail])
  current: BaseCostAnalyticDetail[]

  @Field(() => [BaseCostAnalyticDetail])
  prev: BaseCostAnalyticDetail[]

  @Field(() => GraphQLJSON, { nullable: true })
  prevPeriod?: DateRange
}
