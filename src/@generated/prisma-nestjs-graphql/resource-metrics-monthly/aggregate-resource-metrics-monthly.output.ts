import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCountAggregate } from './resource-metrics-monthly-count-aggregate.output';
import { ResourceMetricsMonthlyAvgAggregate } from './resource-metrics-monthly-avg-aggregate.output';
import { ResourceMetricsMonthlySumAggregate } from './resource-metrics-monthly-sum-aggregate.output';
import { ResourceMetricsMonthlyMinAggregate } from './resource-metrics-monthly-min-aggregate.output';
import { ResourceMetricsMonthlyMaxAggregate } from './resource-metrics-monthly-max-aggregate.output';

@ObjectType()
export class AggregateResourceMetricsMonthly {

    @Field(() => ResourceMetricsMonthlyCountAggregate, {nullable:true})
    _count?: ResourceMetricsMonthlyCountAggregate;

    @Field(() => ResourceMetricsMonthlyAvgAggregate, {nullable:true})
    _avg?: ResourceMetricsMonthlyAvgAggregate;

    @Field(() => ResourceMetricsMonthlySumAggregate, {nullable:true})
    _sum?: ResourceMetricsMonthlySumAggregate;

    @Field(() => ResourceMetricsMonthlyMinAggregate, {nullable:true})
    _min?: ResourceMetricsMonthlyMinAggregate;

    @Field(() => ResourceMetricsMonthlyMaxAggregate, {nullable:true})
    _max?: ResourceMetricsMonthlyMaxAggregate;
}
