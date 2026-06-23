import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereInput } from '../resource-metrics-hourly/resource-metrics-hourly-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyOrderByWithRelationInput } from '../resource-metrics-hourly/resource-metrics-hourly-order-by-with-relation.input';
import { ResourceMetricsHourlyWhereUniqueInput } from '../resource-metrics-hourly/resource-metrics-hourly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsHourlyScalarFieldEnum } from '../resource-metrics-hourly/resource-metrics-hourly-scalar-field.enum';

@ArgsType()
export class FindFirstResourceMetricsHourlyOrThrowArgs {

    @Field(() => ResourceMetricsHourlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereInput)
    where?: ResourceMetricsHourlyWhereInput;

    @Field(() => [ResourceMetricsHourlyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsHourlyOrderByWithRelationInput>;

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:true})
    cursor?: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceMetricsHourlyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceMetricsHourlyScalarFieldEnum>;
}
