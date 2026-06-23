import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCountAggregate } from './resource-metrics-weekly-count-aggregate.output';
import { ResourceMetricsWeeklyAvgAggregate } from './resource-metrics-weekly-avg-aggregate.output';
import { ResourceMetricsWeeklySumAggregate } from './resource-metrics-weekly-sum-aggregate.output';
import { ResourceMetricsWeeklyMinAggregate } from './resource-metrics-weekly-min-aggregate.output';
import { ResourceMetricsWeeklyMaxAggregate } from './resource-metrics-weekly-max-aggregate.output';

@ObjectType()
export class AggregateResourceMetricsWeekly {

    @Field(() => ResourceMetricsWeeklyCountAggregate, {nullable:true})
    _count?: ResourceMetricsWeeklyCountAggregate;

    @Field(() => ResourceMetricsWeeklyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsWeeklyAvgAggregate;

    @Field(() => ResourceMetricsWeeklySumAggregate, {nullable:true})
    _sum?: ResourceMetricsWeeklySumAggregate;

    @Field(() => ResourceMetricsWeeklyMinAggregate, {nullable:true})
    _min?: ResourceMetricsWeeklyMinAggregate;

    @Field(() => ResourceMetricsWeeklyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsWeeklyMaxAggregate;
}
