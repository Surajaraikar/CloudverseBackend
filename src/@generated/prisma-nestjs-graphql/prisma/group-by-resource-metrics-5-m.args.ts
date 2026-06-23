import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereInput } from '../resource-metrics-5-m/resource-metrics-5-m-where.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mOrderByWithAggregationInput } from '../resource-metrics-5-m/resource-metrics-5-m-order-by-with-aggregation.input';
import { ResourceMetrics5mScalarFieldEnum } from '../resource-metrics-5-m/resource-metrics-5-m-scalar-field.enum';
import { ResourceMetrics5mScalarWhereWithAggregatesInput } from '../resource-metrics-5-m/resource-metrics-5-m-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';

@ArgsType()
export class GroupByResourceMetrics5MArgs {

    @Field(() => ResourceMetrics5mWhereInput, {nullable:true})
    @Type(() => ResourceMetrics5mWhereInput)
    where?: ResourceMetrics5mWhereInput;

    @Field(() => [ResourceMetrics5mOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceMetrics5mOrderByWithAggregationInput>;

    @Field(() => [ResourceMetrics5mScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceMetrics5mScalarFieldEnum>;

    @Field(() => ResourceMetrics5mScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceMetrics5mScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;
}
