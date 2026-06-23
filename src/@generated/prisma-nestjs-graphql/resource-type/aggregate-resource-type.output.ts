import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ResourceTypeCountAggregate } from './resource-type-count-aggregate.output';
import { ResourceTypeAvgAggregate } from './resource-type-avg-aggregate.output';
import { ResourceTypeSumAggregate } from './resource-type-sum-aggregate.output';
import { ResourceTypeMinAggregate } from './resource-type-min-aggregate.output';
import { ResourceTypeMaxAggregate } from './resource-type-max-aggregate.output';

@ObjectType()
export class AggregateResourceType {

    @Field(() => ResourceTypeCountAggregate, {nullable:true})
    _count?: ResourceTypeCountAggregate;

    @Field(() => ResourceTypeAvgAggregate, {nullable:true})
    _avg?: ResourceTypeAvgAggregate;

    @Field(() => ResourceTypeSumAggregate, {nullable:true})
    _sum?: ResourceTypeSumAggregate;

    @Field(() => ResourceTypeMinAggregate, {nullable:true})
    _min?: ResourceTypeMinAggregate;

    @Field(() => ResourceTypeMaxAggregate, {nullable:true})
    _max?: ResourceTypeMaxAggregate;
}
