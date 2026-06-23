import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereInput } from './resource-metrics-daily-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyOrderByWithAggregationInput } from './resource-metrics-daily-order-by-with-aggregation.input';
import { ResourceMetricsDailyScalarFieldEnum } from './resource-metrics-daily-scalar-field.enum';
import { ResourceMetricsDailyScalarWhereWithAggregatesInput } from './resource-metrics-daily-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsDailyCountAggregateInput } from './resource-metrics-daily-count-aggregate.input';
import { ResourceMetricsDailyAvgAggregateInput } from './resource-metrics-daily-avg-aggregate.input';
import { ResourceMetricsDailySumAggregateInput } from './resource-metrics-daily-sum-aggregate.input';
import { ResourceMetricsDailyMinAggregateInput } from './resource-metrics-daily-min-aggregate.input';
import { ResourceMetricsDailyMaxAggregateInput } from './resource-metrics-daily-max-aggregate.input';

@ArgsType()
export class ResourceMetricsDailyGroupByArgs {

    @Field(() => ResourceMetricsDailyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsDailyWhereInput)
    where?: ResourceMetricsDailyWhereInput;

    @Field(() => [ResourceMetricsDailyOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsDailyOrderByWithAggregationInput>;

    @Field(() => [ResourceMetricsDailyScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceMetricsDailyScalarFieldEnum>;

    @Field(() => ResourceMetricsDailyScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceMetricsDailyScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => ResourceMetricsDailyCountAggregateInput, {nullable:true})
    _count?: ResourceMetricsDailyCountAggregateInput;

    @Field(() => ResourceMetricsDailyAvgAggregateInput, {nullable:true})
    _avg?: ResourceMetricsDailyAvgAggregateInput;

    @Field(() => ResourceMetricsDailySumAggregateInput, {nullable:true})
    _sum?: ResourceMetricsDailySumAggregateInput;

    @Field(() => ResourceMetricsDailyMinAggregateInput, {nullable:true})
    _min?: ResourceMetricsDailyMinAggregateInput;

    @Field(() => ResourceMetricsDailyMaxAggregateInput, {nullable:true})
    _max?: ResourceMetricsDailyMaxAggregateInput;
}
