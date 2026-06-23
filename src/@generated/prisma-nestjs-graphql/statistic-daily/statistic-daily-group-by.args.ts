import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyWhereInput } from './statistic-daily-where.input';
import { Type } from 'class-transformer';
import { StatisticDailyOrderByWithAggregationInput } from './statistic-daily-order-by-with-aggregation.input';
import { StatisticDailyScalarFieldEnum } from './statistic-daily-scalar-field.enum';
import { StatisticDailyScalarWhereWithAggregatesInput } from './statistic-daily-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { StatisticDailyCountAggregateInput } from './statistic-daily-count-aggregate.input';
import { StatisticDailyAvgAggregateInput } from './statistic-daily-avg-aggregate.input';
import { StatisticDailySumAggregateInput } from './statistic-daily-sum-aggregate.input';
import { StatisticDailyMinAggregateInput } from './statistic-daily-min-aggregate.input';
import { StatisticDailyMaxAggregateInput } from './statistic-daily-max-aggregate.input';

@ArgsType()
export class StatisticDailyGroupByArgs {

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    @Type(() => StatisticDailyWhereInput)
    where?: StatisticDailyWhereInput;

    @Field(() => [StatisticDailyOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<StatisticDailyOrderByWithAggregationInput>;

    @Field(() => [StatisticDailyScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof StatisticDailyScalarFieldEnum>;

    @Field(() => StatisticDailyScalarWhereWithAggregatesInput, {nullable:true})
    having?: StatisticDailyScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => StatisticDailyCountAggregateInput, {nullable:true})
    _count?: StatisticDailyCountAggregateInput;

    @Field(() => StatisticDailyAvgAggregateInput, {nullable:true})
    _avg?: StatisticDailyAvgAggregateInput;

    @Field(() => StatisticDailySumAggregateInput, {nullable:true})
    _sum?: StatisticDailySumAggregateInput;

    @Field(() => StatisticDailyMinAggregateInput, {nullable:true})
    _min?: StatisticDailyMinAggregateInput;

    @Field(() => StatisticDailyMaxAggregateInput, {nullable:true})
    _max?: StatisticDailyMaxAggregateInput;
}
