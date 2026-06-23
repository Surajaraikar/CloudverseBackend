import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceMetricsHourlyCountOrderByAggregateInput } from './resource-metrics-hourly-count-order-by-aggregate.input';
import { ResourceMetricsHourlyAvgOrderByAggregateInput } from './resource-metrics-hourly-avg-order-by-aggregate.input';
import { ResourceMetricsHourlyMaxOrderByAggregateInput } from './resource-metrics-hourly-max-order-by-aggregate.input';
import { ResourceMetricsHourlyMinOrderByAggregateInput } from './resource-metrics-hourly-min-order-by-aggregate.input';
import { ResourceMetricsHourlySumOrderByAggregateInput } from './resource-metrics-hourly-sum-order-by-aggregate.input';

@InputType()
export class ResourceMetricsHourlyOrderByWithAggregationInput {

    @HideField()
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    label?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    datetime?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    avgValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    minValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    maxValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    totalValue?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    unit?: keyof typeof SortOrder;

    @HideField()
    isDeleted?: keyof typeof SortOrder;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @HideField()
    regionId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => ResourceMetricsHourlyCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceMetricsHourlyCountOrderByAggregateInput;

    @Field(() => ResourceMetricsHourlyAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceMetricsHourlyAvgOrderByAggregateInput;

    @Field(() => ResourceMetricsHourlyMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceMetricsHourlyMaxOrderByAggregateInput;

    @Field(() => ResourceMetricsHourlyMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceMetricsHourlyMinOrderByAggregateInput;

    @Field(() => ResourceMetricsHourlySumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceMetricsHourlySumOrderByAggregateInput;
}
