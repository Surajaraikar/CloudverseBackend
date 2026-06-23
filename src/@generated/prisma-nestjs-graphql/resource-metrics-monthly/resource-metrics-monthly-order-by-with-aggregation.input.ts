import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceMetricsMonthlyCountOrderByAggregateInput } from './resource-metrics-monthly-count-order-by-aggregate.input';
import { ResourceMetricsMonthlyAvgOrderByAggregateInput } from './resource-metrics-monthly-avg-order-by-aggregate.input';
import { ResourceMetricsMonthlyMaxOrderByAggregateInput } from './resource-metrics-monthly-max-order-by-aggregate.input';
import { ResourceMetricsMonthlyMinOrderByAggregateInput } from './resource-metrics-monthly-min-order-by-aggregate.input';
import { ResourceMetricsMonthlySumOrderByAggregateInput } from './resource-metrics-monthly-sum-order-by-aggregate.input';

@InputType()
export class ResourceMetricsMonthlyOrderByWithAggregationInput {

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

    @Field(() => ResourceMetricsMonthlyCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceMetricsMonthlyCountOrderByAggregateInput;

    @Field(() => ResourceMetricsMonthlyAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceMetricsMonthlyAvgOrderByAggregateInput;

    @Field(() => ResourceMetricsMonthlyMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceMetricsMonthlyMaxOrderByAggregateInput;

    @Field(() => ResourceMetricsMonthlyMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceMetricsMonthlyMinOrderByAggregateInput;

    @Field(() => ResourceMetricsMonthlySumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceMetricsMonthlySumOrderByAggregateInput;
}
