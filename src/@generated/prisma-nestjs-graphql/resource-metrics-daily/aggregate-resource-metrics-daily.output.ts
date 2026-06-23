import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ResourceMetricsDailyCountAggregate } from './resource-metrics-daily-count-aggregate.output';
import { ResourceMetricsDailyAvgAggregate } from './resource-metrics-daily-avg-aggregate.output';
import { ResourceMetricsDailySumAggregate } from './resource-metrics-daily-sum-aggregate.output';
import { ResourceMetricsDailyMinAggregate } from './resource-metrics-daily-min-aggregate.output';
import { ResourceMetricsDailyMaxAggregate } from './resource-metrics-daily-max-aggregate.output';

@ObjectType()
export class AggregateResourceMetricsDaily {

    @Field(() => ResourceMetricsDailyCountAggregate, {nullable:true})
    _count?: ResourceMetricsDailyCountAggregate;

    @Field(() => ResourceMetricsDailyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsDailyAvgAggregate;

    @Field(() => ResourceMetricsDailySumAggregate, {nullable:true})
    _sum?: ResourceMetricsDailySumAggregate;

    @Field(() => ResourceMetricsDailyMinAggregate, {nullable:true})
    _min?: ResourceMetricsDailyMinAggregate;

    @Field(() => ResourceMetricsDailyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsDailyMaxAggregate;
}
