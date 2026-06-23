import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceMetricsDailyCountOrderByAggregateInput } from './resource-metrics-daily-count-order-by-aggregate.input';
import { ResourceMetricsDailyAvgOrderByAggregateInput } from './resource-metrics-daily-avg-order-by-aggregate.input';
import { ResourceMetricsDailyMaxOrderByAggregateInput } from './resource-metrics-daily-max-order-by-aggregate.input';
import { ResourceMetricsDailyMinOrderByAggregateInput } from './resource-metrics-daily-min-order-by-aggregate.input';
import { ResourceMetricsDailySumOrderByAggregateInput } from './resource-metrics-daily-sum-order-by-aggregate.input';

@InputType()
export class ResourceMetricsDailyOrderByWithAggregationInput {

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

    @Field(() => ResourceMetricsDailyCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceMetricsDailyCountOrderByAggregateInput;

    @Field(() => ResourceMetricsDailyAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceMetricsDailyAvgOrderByAggregateInput;

    @Field(() => ResourceMetricsDailyMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceMetricsDailyMaxOrderByAggregateInput;

    @Field(() => ResourceMetricsDailyMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceMetricsDailyMinOrderByAggregateInput;

    @Field(() => ResourceMetricsDailySumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceMetricsDailySumOrderByAggregateInput;
}
