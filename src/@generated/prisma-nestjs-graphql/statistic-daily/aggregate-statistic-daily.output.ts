import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { StatisticDailyCountAggregate } from './statistic-daily-count-aggregate.output';
import { StatisticDailyAvgAggregate } from './statistic-daily-avg-aggregate.output';
import { StatisticDailySumAggregate } from './statistic-daily-sum-aggregate.output';
import { StatisticDailyMinAggregate } from './statistic-daily-min-aggregate.output';
import { StatisticDailyMaxAggregate } from './statistic-daily-max-aggregate.output';

@ObjectType()
export class AggregateStatisticDaily {

    @Field(() => StatisticDailyCountAggregate, {nullable:true})
    _count?: StatisticDailyCountAggregate;

    @Field(() => StatisticDailyAvgAggregate, {nullable:true})
    _avg?: StatisticDailyAvgAggregate;

    @Field(() => StatisticDailySumAggregate, {nullable:true})
    _sum?: StatisticDailySumAggregate;

    @Field(() => StatisticDailyMinAggregate, {nullable:true})
    _min?: StatisticDailyMinAggregate;

    @Field(() => StatisticDailyMaxAggregate, {nullable:true})
    _max?: StatisticDailyMaxAggregate;
}
