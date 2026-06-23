import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataWhereInput } from './resource-data-where.input';
import { Type } from 'class-transformer';
import { ResourceDataOrderByWithAggregationInput } from './resource-data-order-by-with-aggregation.input';
import { ResourceDataScalarFieldEnum } from './resource-data-scalar-field.enum';
import { ResourceDataScalarWhereWithAggregatesInput } from './resource-data-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ResourceDataCountAggregateInput } from './resource-data-count-aggregate.input';
import { ResourceDataAvgAggregateInput } from './resource-data-avg-aggregate.input';
import { ResourceDataSumAggregateInput } from './resource-data-sum-aggregate.input';
import { ResourceDataMinAggregateInput } from './resource-data-min-aggregate.input';
import { ResourceDataMaxAggregateInput } from './resource-data-max-aggregate.input';

@ArgsType()
export class ResourceDataGroupByArgs {

    @Field(() => ResourceDataWhereInput, {nullable:true})
    @Type(() => ResourceDataWhereInput)
    where?: ResourceDataWhereInput;

    @Field(() => [ResourceDataOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceDataOrderByWithAggregationInput>;

    @Field(() => [ResourceDataScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceDataScalarFieldEnum>;

    @Field(() => ResourceDataScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceDataScalarWhereWithAggregatesInput;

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
