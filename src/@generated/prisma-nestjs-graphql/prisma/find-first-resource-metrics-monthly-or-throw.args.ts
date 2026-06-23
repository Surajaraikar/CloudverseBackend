import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereInput } from '../resource-metrics-monthly/resource-metrics-monthly-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyOrderByWithRelationInput } from '../resource-metrics-monthly/resource-metrics-monthly-order-by-with-relation.input';
import { ResourceMetricsMonthlyWhereUniqueInput } from '../resource-metrics-monthly/resource-metrics-monthly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsMonthlyScalarFieldEnum } from '../resource-metrics-monthly/resource-metrics-monthly-scalar-field.enum';

@ArgsType()
export class FindFirstResourceMetricsMonthlyOrThrowArgs {

    @Field(() => ResourceMetricsMonthlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereInput)
    where?: ResourceMetricsMonthlyWhereInput;

    @Field(() => [ResourceMetricsMonthlyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsMonthlyOrderByWithRelationInput>;

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:true})
    cursor?: ResourceMetricsMonthlyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceMetricsMonthlyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceMetricsMonthlyScalarFieldEnum>;
}
