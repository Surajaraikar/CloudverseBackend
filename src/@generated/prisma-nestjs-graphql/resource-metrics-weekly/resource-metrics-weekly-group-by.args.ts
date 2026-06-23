import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereInput } from './resource-metrics-weekly-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyOrderByWithAggregationInput } from './resource-metrics-weekly-order-by-with-aggregation.input';
import { ResourceMetricsWeeklyScalarFieldEnum } from './resource-metrics-weekly-scalar-field.enum';
import { ResourceMetricsWeeklyScalarWhereWithAggregatesInput } from './resource-metrics-weekly-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCountAggregateInput } from './resource-metrics-weekly-count-aggregate.input';
import { ResourceMetricsWeeklyAvgAggregateInput } from './resource-metrics-weekly-avg-aggregate.input';
import { ResourceMetricsWeeklySumAggregateInput } from './resource-metrics-weekly-sum-aggregate.input';
import { ResourceMetricsWeeklyMinAggregateInput } from './resource-metrics-weekly-min-aggregate.input';
import { ResourceMetricsWeeklyMaxAggregateInput } from './resource-metrics-weekly-max-aggregate.input';

@ArgsType()
export class ResourceMetricsWeeklyGroupByArgs {

    @Field(() => ResourceMetricsWeeklyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereInput)
    where?: ResourceMetricsWeeklyWhereInput;

    @Field(() => [ResourceMetricsWeeklyOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ResourceMetricsWeeklyOrderByWithAggregationInput>;

    @Field(() => [ResourceMetricsWeeklyScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ResourceMetricsWeeklyScalarFieldEnum>;

    @Field(() => ResourceMetricsWeeklyScalarWhereWithAggregatesInput, {nullable:true})
    having?: ResourceMetricsWeeklyScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => ResourceMetricsWeeklyCountAggregateInput, {nullable:true})
    _count?: ResourceMetricsWeeklyCountAggregateInput;

    @Field(() => ResourceMetricsWeeklyAvgAggregateInput, {nullable:true})
    _avg?: ResourceMetricsWeeklyAvgAggregateInput;

    @Field(() => ResourceMetricsWeeklySumAggregateInput, {nullable:true})
    _sum?: ResourceMetricsWeeklySumAggregateInput;

    @Field(() => ResourceMetricsWeeklyMinAggregateInput, {nullable:true})
    _min?: ResourceMetricsWeeklyMinAggregateInput;

    @Field(() => ResourceMetricsWeeklyMaxAggregateInput, {nullable:true})
    _max?: ResourceMetricsWeeklyMaxAggregateInput;
}
