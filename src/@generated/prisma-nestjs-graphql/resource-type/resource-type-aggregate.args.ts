import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeWhereInput } from './resource-type-where.input';
import { Type } from 'class-transformer';
import { ResourceTypeOrderByWithRelationInput } from './resource-type-order-by-with-relation.input';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceTypeCountAggregateInput } from './resource-type-count-aggregate.input';
import { ResourceTypeAvgAggregateInput } from './resource-type-avg-aggregate.input';
import { ResourceTypeSumAggregateInput } from './resource-type-sum-aggregate.input';
import { ResourceTypeMinAggregateInput } from './resource-type-min-aggregate.input';
import { ResourceTypeMaxAggregateInput } from './resource-type-max-aggregate.input';

@ArgsType()
export class ResourceTypeAggregateArgs {

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    @Type(() => ResourceTypeWhereInput)
    where?: ResourceTypeWhereInput;

    @Field(() => [ResourceTypeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceTypeOrderByWithRelationInput>;

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:true})
    cursor?: ResourceTypeWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => ResourceTypeCountAggregateInput, {nullable:true})
    _count?: ResourceTypeCountAggregateInput;

    @Field(() => ResourceTypeAvgAggregateInput, {nullable:true})
    _avg?: ResourceTypeAvgAggregateInput;

    @Field(() => ResourceTypeSumAggregateInput, {nullable:true})
    _sum?: ResourceTypeSumAggregateInput;

    @Field(() => ResourceTypeMinAggregateInput, {nullable:true})
    _min?: ResourceTypeMinAggregateInput;

    @Field(() => ResourceTypeMaxAggregateInput, {nullable:true})
    _max?: ResourceTypeMaxAggregateInput;
}
