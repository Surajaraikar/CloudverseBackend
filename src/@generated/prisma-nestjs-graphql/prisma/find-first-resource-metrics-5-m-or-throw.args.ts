import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereInput } from '../resource-metrics-5-m/resource-metrics-5-m-where.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mOrderByWithRelationInput } from '../resource-metrics-5-m/resource-metrics-5-m-order-by-with-relation.input';
import { ResourceMetrics5mWhereUniqueInput } from '../resource-metrics-5-m/resource-metrics-5-m-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetrics5mScalarFieldEnum } from '../resource-metrics-5-m/resource-metrics-5-m-scalar-field.enum';

@ArgsType()
export class FindFirstResourceMetrics5MOrThrowArgs {

    @Field(() => ResourceMetrics5mWhereInput, {nullable:true})
    @Type(() => ResourceMetrics5mWhereInput)
    where?: ResourceMetrics5mWhereInput;

    @Field(() => [ResourceMetrics5mOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceMetrics5mOrderByWithRelationInput>;

    @Field(() => ResourceMetrics5mWhereUniqueInput, {nullable:true})
    cursor?: ResourceMetrics5mWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceMetrics5mScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceMetrics5mScalarFieldEnum>;
}
