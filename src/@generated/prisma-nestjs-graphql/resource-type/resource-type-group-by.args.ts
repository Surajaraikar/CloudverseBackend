import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeWhereInput } from './resource-type-where.input';
import { Type } from 'class-transformer';
import { ResourceTypeOrderByWithAggregationInput } from './resource-type-order-by-with-aggregation.input';
import { ResourceTypeScalarFieldEnum } from './resource-type-scalar-field.enum';
import { ResourceTypeScalarWhereWithAggregatesInput } from './resource-type-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ResourceTypeCountAggregateInput } from './resource-type-count-aggregate.input';
import { ResourceTypeAvgAggregateInput } from './resource-type-avg-aggregate.input';
import { ResourceTypeSumAggregateInput } from './resource-type-sum-aggregate.input';
import { ResourceTypeMinAggregateInput } from './resource-type-min-aggregate.input';
import { ResourceTypeMaxAggregateInput } from './resource-type-max-aggregate.input';

@ArgsType()
export class ResourceTypeGroupByArgs {

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    @Type(() => ResourceTypeWhereInput)
    where?: ResourceTypeWhereInput;

    @Field(() => [ResourceTypeOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceTypeOrderByWithAggregationInput>;

    @Field(() => [ResourceTypeScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceTypeScalarFieldEnum>;

    @Field(() => ResourceTypeScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceTypeScalarWhereWithAggregatesInput;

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
