import { ArgsType, OmitType } from '@nestjs/graphql'
import { CostMonthlyAggregateArgs } from '@generated/prisma-nestjs-graphql/cost-monthly/cost-monthly-aggregate.args'

@ArgsType()
export class SumCostMonthlyArgs extends OmitType(CostMonthlyAggregateArgs, [
  'orderBy',
]) {}
