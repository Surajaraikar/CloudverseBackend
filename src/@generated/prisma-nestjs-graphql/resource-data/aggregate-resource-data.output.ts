import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ResourceDataCountAggregate } from './resource-data-count-aggregate.output';
import { ResourceDataAvgAggregate } from './resource-data-avg-aggregate.output';
import { ResourceDataSumAggregate } from './resource-data-sum-aggregate.output';
import { ResourceDataMinAggregate } from './resource-data-min-aggregate.output';
import { ResourceDataMaxAggregate } from './resource-data-max-aggregate.output';

@ObjectType()
export class AggregateResourceData {

    @Field(() => ResourceDataCountAggregate, {nullable:true})
    _count?: ResourceDataCountAggregate;

    @Field(() => ResourceDataAvgAggregate, {nullable:true})
    _avg?: ResourceDataAvgAggregate;

    @Field(() => ResourceDataSumAggregate, {nullable:true})
    _sum?: ResourceDataSumAggregate;

    @Field(() => ResourceDataMinAggregate, {nullable:true})
    _min?: ResourceDataMinAggregate;

    @Field(() => ResourceDataMaxAggregate, {nullable:true})
    _max?: ResourceDataMaxAggregate;
}
