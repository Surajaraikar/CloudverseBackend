import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereInput } from '../resource-metrics-weekly/resource-metrics-weekly-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyOrderByWithRelationInput } from '../resource-metrics-weekly/resource-metrics-weekly-order-by-with-relation.input';
import { ResourceMetricsWeeklyWhereUniqueInput } from '../resource-metrics-weekly/resource-metrics-weekly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsWeeklyScalarFieldEnum } from '../resource-metrics-weekly/resource-metrics-weekly-scalar-field.enum';

@ArgsType()
export class FindFirstResourceMetricsWeeklyOrThrowArgs {

    @Field(() => ResourceMetricsWeeklyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereInput)
    where?: ResourceMetricsWeeklyWhereInput;

    @Field(() => [ResourceMetricsWeeklyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsWeeklyOrderByWithRelationInput>;

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:true})
    cursor?: ResourceMetricsWeeklyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceMetricsWeeklyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceMetricsWeeklyScalarFieldEnum>;
}
