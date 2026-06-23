import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ResourceTypeCountAggregate } from './resource-type-count-aggregate.output';
import { ResourceTypeAvgAggregate } from './resource-type-avg-aggregate.output';
import { ResourceTypeSumAggregate } from './resource-type-sum-aggregate.output';
import { ResourceTypeMinAggregate } from './resource-type-min-aggregate.output';
import { ResourceTypeMaxAggregate } from './resource-type-max-aggregate.output';

@ObjectType()
export class ResourceTypeGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    label?: string;

    @Field(() => Int, {nullable:false})
    categoryId!: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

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
