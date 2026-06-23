import { CostMonthlyAggregateArgs } from '@generated/prisma-nestjs-graphql/cost-monthly/cost-monthly-aggregate.args'
import { ArgsType, Field, Int, OmitType } from '@nestjs/graphql'
import { IsNumber, IsOptional, Max, Min } from 'class-validator'

@ArgsType()
export class CostMonthlyAggregateCustomArgs extends OmitType(
  CostMonthlyAggregateArgs,
  ['orderBy', 'take'],
) {
  @Field(() => Int, { nullable: true, defaultValue: 20 })
  @IsOptional()
  @Min(0)
  @Max(100)
  @IsNumber()
  take?: number
}
