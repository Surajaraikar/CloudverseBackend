import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCountAggregate } from './resource-metrics-hourly-count-aggregate.output';
import { ResourceMetricsHourlyAvgAggregate } from './resource-metrics-hourly-avg-aggregate.output';
import { ResourceMetricsHourlySumAggregate } from './resource-metrics-hourly-sum-aggregate.output';
import { ResourceMetricsHourlyMinAggregate } from './resource-metrics-hourly-min-aggregate.output';
import { ResourceMetricsHourlyMaxAggregate } from './resource-metrics-hourly-max-aggregate.output';

@ObjectType()
export class AggregateResourceMetricsHourly {

    @Field(() => ResourceMetricsHourlyCountAggregate, {nullable:true})
    _count?: ResourceMetricsHourlyCountAggregate;

    @Field(() => ResourceMetricsHourlyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsHourlyAvgAggregate;

    @Field(() => ResourceMetricsHourlySumAggregate, {nullable:true})
    _sum?: ResourceMetricsHourlySumAggregate;

    @Field(() => ResourceMetricsHourlyMinAggregate, {nullable:true})
    _min?: ResourceMetricsHourlyMinAggregate;

    @Field(() => ResourceMetricsHourlyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsHourlyMaxAggregate;
}
