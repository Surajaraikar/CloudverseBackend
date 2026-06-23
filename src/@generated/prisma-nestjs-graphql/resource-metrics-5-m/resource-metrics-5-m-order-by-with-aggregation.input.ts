import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceMetrics5mCountOrderByAggregateInput } from './resource-metrics-5-m-count-order-by-aggregate.input';
import { ResourceMetrics5mAvgOrderByAggregateInput } from './resource-metrics-5-m-avg-order-by-aggregate.input';
import { ResourceMetrics5mMaxOrderByAggregateInput } from './resource-metrics-5-m-max-order-by-aggregate.input';
import { ResourceMetrics5mMinOrderByAggregateInput } from './resource-metrics-5-m-min-order-by-aggregate.input';
import { ResourceMetrics5mSumOrderByAggregateInput } from './resource-metrics-5-m-sum-order-by-aggregate.input';

@InputType()
export class ResourceMetrics5mOrderByWithAggregationInput {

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

    @Field(() => ResourceMetrics5mCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceMetrics5mCountOrderByAggregateInput;

    @Field(() => ResourceMetrics5mAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceMetrics5mAvgOrderByAggregateInput;

    @Field(() => ResourceMetrics5mMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceMetrics5mMaxOrderByAggregateInput;

    @Field(() => ResourceMetrics5mMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceMetrics5mMinOrderByAggregateInput;

    @Field(() => ResourceMetrics5mSumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceMetrics5mSumOrderByAggregateInput;
}
