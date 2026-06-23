import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereInput } from '../resource-metrics-daily/resource-metrics-daily-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyOrderByWithRelationInput } from '../resource-metrics-daily/resource-metrics-daily-order-by-with-relation.input';
import { ResourceMetricsDailyWhereUniqueInput } from '../resource-metrics-daily/resource-metrics-daily-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsDailyScalarFieldEnum } from '../resource-metrics-daily/resource-metrics-daily-scalar-field.enum';

@ArgsType()
export class FindFirstResourceMetricsDailyOrThrowArgs {

    @Field(() => ResourceMetricsDailyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsDailyWhereInput)
    where?: ResourceMetricsDailyWhereInput;

    @Field(() => [ResourceMetricsDailyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsDailyOrderByWithRelationInput>;

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:true})
    cursor?: ResourceMetricsDailyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [ResourceMetricsDailyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof ResourceMetricsDailyScalarFieldEnum>;
}
