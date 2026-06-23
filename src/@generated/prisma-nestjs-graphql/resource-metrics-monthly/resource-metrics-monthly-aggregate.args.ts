import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereInput } from './resource-metrics-monthly-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyOrderByWithRelationInput } from './resource-metrics-monthly-order-by-with-relation.input';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCountAggregateInput } from './resource-metrics-monthly-count-aggregate.input';
import { ResourceMetricsMonthlyAvgAggregateInput } from './resource-metrics-monthly-avg-aggregate.input';
import { ResourceMetricsMonthlySumAggregateInput } from './resource-metrics-monthly-sum-aggregate.input';
import { ResourceMetricsMonthlyMinAggregateInput } from './resource-metrics-monthly-min-aggregate.input';
import { ResourceMetricsMonthlyMaxAggregateInput } from './resource-metrics-monthly-max-aggregate.input';

@ArgsType()
export class ResourceMetricsMonthlyAggregateArgs {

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

    @Field(() => ResourceMetricsMonthlyCountAggregateInput, {nullable:true})
    _count?: ResourceMetricsMonthlyCountAggregateInput;

    @Field(() => ResourceMetricsMonthlyAvgAggregateInput, {nullable:true})
    _avg?: ResourceMetricsMonthlyAvgAggregateInput;

    @Field(() => ResourceMetricsMonthlySumAggregateInput, {nullable:true})
    _sum?: ResourceMetricsMonthlySumAggregateInput;

    @Field(() => ResourceMetricsMonthlyMinAggregateInput, {nullable:true})
    _min?: ResourceMetricsMonthlyMinAggregateInput;

    @Field(() => ResourceMetricsMonthlyMaxAggregateInput, {nullable:true})
    _max?: ResourceMetricsMonthlyMaxAggregateInput;
}
