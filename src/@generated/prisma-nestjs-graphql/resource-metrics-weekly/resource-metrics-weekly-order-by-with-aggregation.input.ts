import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceMetricsWeeklyCountOrderByAggregateInput } from './resource-metrics-weekly-count-order-by-aggregate.input';
import { ResourceMetricsWeeklyAvgOrderByAggregateInput } from './resource-metrics-weekly-avg-order-by-aggregate.input';
import { ResourceMetricsWeeklyMaxOrderByAggregateInput } from './resource-metrics-weekly-max-order-by-aggregate.input';
import { ResourceMetricsWeeklyMinOrderByAggregateInput } from './resource-metrics-weekly-min-order-by-aggregate.input';
import { ResourceMetricsWeeklySumOrderByAggregateInput } from './resource-metrics-weekly-sum-order-by-aggregate.input';

@InputType()
export class ResourceMetricsWeeklyOrderByWithAggregationInput {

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

    @Field(() => ResourceMetricsWeeklyCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceMetricsWeeklyCountOrderByAggregateInput;

    @Field(() => ResourceMetricsWeeklyAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceMetricsWeeklyAvgOrderByAggregateInput;

    @Field(() => ResourceMetricsWeeklyMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceMetricsWeeklyMaxOrderByAggregateInput;

    @Field(() => ResourceMetricsWeeklyMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceMetricsWeeklyMinOrderByAggregateInput;

    @Field(() => ResourceMetricsWeeklySumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceMetricsWeeklySumOrderByAggregateInput;
}
