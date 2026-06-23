import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataWhereInput } from './resource-data-where.input';
import { Type } from 'class-transformer';
import { ResourceDataOrderByWithRelationInput } from './resource-data-order-by-with-relation.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceDataCountAggregateInput } from './resource-data-count-aggregate.input';
import { ResourceDataAvgAggregateInput } from './resource-data-avg-aggregate.input';
import { ResourceDataSumAggregateInput } from './resource-data-sum-aggregate.input';
import { ResourceDataMinAggregateInput } from './resource-data-min-aggregate.input';
import { ResourceDataMaxAggregateInput } from './resource-data-max-aggregate.input';

@ArgsType()
export class ResourceDataAggregateArgs {

    @Field(() => ResourceDataWhereInput, {nullable:true})
    @Type(() => ResourceDataWhereInput)
    where?: ResourceDataWhereInput;

    @Field(() => [ResourceDataOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceDataOrderByWithRelationInput>;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    cursor?: ResourceDataWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => ResourceDataCountAggregateInput, {nullable:true})
    _count?: ResourceDataCountAggregateInput;

    @Field(() => ResourceDataAvgAggregateInput, {nullable:true})
    _avg?: ResourceDataAvgAggregateInput;

    @Field(() => ResourceDataSumAggregateInput, {nullable:true})
    _sum?: ResourceDataSumAggregateInput;

    @Field(() => ResourceDataMinAggregateInput, {nullable:true})
    _min?: ResourceDataMinAggregateInput;

    @Field(() => ResourceDataMaxAggregateInput, {nullable:true})
    _max?: ResourceDataMaxAggregateInput;
}
