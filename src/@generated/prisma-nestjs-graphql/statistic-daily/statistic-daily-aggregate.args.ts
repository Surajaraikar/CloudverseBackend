import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { StatisticDailyWhereInput } from './statistic-daily-where.input';
import { Type } from 'class-transformer';
import { StatisticDailyOrderByWithRelationInput } from './statistic-daily-order-by-with-relation.input';
import { StatisticDailyWhereUniqueInput } from './statistic-daily-where-unique.input';
import { Int } from '@nestjs/graphql';
import { StatisticDailyCountAggregateInput } from './statistic-daily-count-aggregate.input';
import { StatisticDailyAvgAggregateInput } from './statistic-daily-avg-aggregate.input';
import { StatisticDailySumAggregateInput } from './statistic-daily-sum-aggregate.input';
import { StatisticDailyMinAggregateInput } from './statistic-daily-min-aggregate.input';
import { StatisticDailyMaxAggregateInput } from './statistic-daily-max-aggregate.input';

@ArgsType()
export class StatisticDailyAggregateArgs {

    @Field(() => StatisticDailyWhereInput, {nullable:true})
    @Type(() => StatisticDailyWhereInput)
    where?: StatisticDailyWhereInput;

    @Field(() => [StatisticDailyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<StatisticDailyOrderByWithRelationInput>;

    @Field(() => StatisticDailyWhereUniqueInput, {nullable:true})
    cursor?: StatisticDailyWhereUniqueInput;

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
