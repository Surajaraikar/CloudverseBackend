import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereInput } from './resource-metrics-hourly-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyOrderByWithAggregationInput } from './resource-metrics-hourly-order-by-with-aggregation.input';
import { ResourceMetricsHourlyScalarFieldEnum } from './resource-metrics-hourly-scalar-field.enum';
import { ResourceMetricsHourlyScalarWhereWithAggregatesInput } from './resource-metrics-hourly-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsHourlyCountAggregateInput } from './resource-metrics-hourly-count-aggregate.input';
import { ResourceMetricsHourlyAvgAggregateInput } from './resource-metrics-hourly-avg-aggregate.input';
import { ResourceMetricsHourlySumAggregateInput } from './resource-metrics-hourly-sum-aggregate.input';
import { ResourceMetricsHourlyMinAggregateInput } from './resource-metrics-hourly-min-aggregate.input';
import { ResourceMetricsHourlyMaxAggregateInput } from './resource-metrics-hourly-max-aggregate.input';

@ArgsType()
export class ResourceMetricsHourlyGroupByArgs {

    @Field(() => ResourceMetricsHourlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereInput)
    where?: ResourceMetricsHourlyWhereInput;

    @Field(() => [ResourceMetricsHourlyOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsHourlyOrderByWithAggregationInput>;

    @Field(() => [ResourceMetricsHourlyScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceMetricsHourlyScalarFieldEnum>;

    @Field(() => ResourceMetricsHourlyScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceMetricsHourlyScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => ResourceMetricsHourlyCountAggregateInput, {nullable:true})
    _count?: ResourceMetricsHourlyCountAggregateInput;

    @Field(() => ResourceMetricsHourlyAvgAggregateInput, {nullable:true})
    _avg?: ResourceMetricsHourlyAvgAggregateInput;

    @Field(() => ResourceMetricsHourlySumAggregateInput, {nullable:true})
    _sum?: ResourceMetricsHourlySumAggregateInput;

    @Field(() => ResourceMetricsHourlyMinAggregateInput, {nullable:true})
    _min?: ResourceMetricsHourlyMinAggregateInput;

    @Field(() => ResourceMetricsHourlyMaxAggregateInput, {nullable:true})
    _max?: ResourceMetricsHourlyMaxAggregateInput;
}
