import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ResourceMetrics5mCountAggregate } from './resource-metrics-5-m-count-aggregate.output';
import { ResourceMetrics5mAvgAggregate } from './resource-metrics-5-m-avg-aggregate.output';
import { ResourceMetrics5mSumAggregate } from './resource-metrics-5-m-sum-aggregate.output';
import { ResourceMetrics5mMinAggregate } from './resource-metrics-5-m-min-aggregate.output';
import { ResourceMetrics5mMaxAggregate } from './resource-metrics-5-m-max-aggregate.output';

@ObjectType()
export class AggregateResourceMetrics5m {

    @Field(() => ResourceMetrics5mCountAggregate, {nullable:true})
    _count?: ResourceMetrics5mCountAggregate;

    @Field(() => ResourceMetrics5mAvgAggregate, {nullable:true})
    _avg?: ResourceMetrics5mAvgAggregate;

    @Field(() => ResourceMetrics5mSumAggregate, {nullable:true})
    _sum?: ResourceMetrics5mSumAggregate;

    @Field(() => ResourceMetrics5mMinAggregate, {nullable:true})
    _min?: ResourceMetrics5mMinAggregate;

    @Field(() => ResourceMetrics5mMaxAggregate, {nullable:true})
    _max?: ResourceMetrics5mMaxAggregate;
}
