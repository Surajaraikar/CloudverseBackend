import { DateRange } from '@common/entities/date-range.entity'
import { CostDailyAggregateArgs } from '@generated/prisma-nestjs-graphql/cost-daily/cost-daily-aggregate.args'
import { CostMonthlyAggregateArgs } from '@generated/prisma-nestjs-graphql/cost-monthly/cost-monthly-aggregate.args'
import { CostQuarterlyAggregateArgs } from '@generated/prisma-nestjs-graphql/cost-quarterly/cost-quarterly-aggregate.args'
import { CostWeeklyAggregateArgs } from '@generated/prisma-nestjs-graphql/cost-weekly/cost-weekly-aggregate.args'
import { CostOrderByDto } from '../dto/cost-orderby.dto'
import GraphQLJSON from 'graphql-type-json'
import { ArgsType, Field } from '@nestjs/graphql'

@ArgsType()
export class SumCostDto {
  @Field(() => GraphQLJSON, { nullable: true })
  dto?:
    | CostDailyAggregateArgs
    | CostMonthlyAggregateArgs
    | CostWeeklyAggregateArgs
    | CostQuarterlyAggregateArgs

  @Field(() => String)
  groupBy: string

  @Field(() => DateRange, { nullable: true })
  period?: DateRange

  @Field(() => [CostOrderByDto], { nullable: true })
  orderBy?: CostOrderByDto[]
}
