import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereInput } from './resource-metrics-monthly-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyOrderByWithAggregationInput } from './resource-metrics-monthly-order-by-with-aggregation.input';
import { ResourceMetricsMonthlyScalarFieldEnum } from './resource-metrics-monthly-scalar-field.enum';
import { ResourceMetricsMonthlyScalarWhereWithAggregatesInput } from './resource-metrics-monthly-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCountAggregateInput } from './resource-metrics-monthly-count-aggregate.input';
import { ResourceMetricsMonthlyAvgAggregateInput } from './resource-metrics-monthly-avg-aggregate.input';
import { ResourceMetricsMonthlySumAggregateInput } from './resource-metrics-monthly-sum-aggregate.input';
import { ResourceMetricsMonthlyMinAggregateInput } from './resource-metrics-monthly-min-aggregate.input';
import { ResourceMetricsMonthlyMaxAggregateInput } from './resource-metrics-monthly-max-aggregate.input';

@ArgsType()
export class ResourceMetricsMonthlyGroupByArgs {

    @Field(() => ResourceMetricsMonthlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereInput)
    where?: ResourceMetricsMonthlyWhereInput;

    @Field(() => [ResourceMetricsMonthlyOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsMonthlyOrderByWithAggregationInput>;

    @Field(() => [ResourceMetricsMonthlyScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceMetricsMonthlyScalarFieldEnum>;

    @Field(() => ResourceMetricsMonthlyScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceMetricsMonthlyScalarWhereWithAggregatesInput;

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
