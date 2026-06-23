import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostMonthlyByRegionCountOrderByAggregateInput } from './cost-monthly-by-region-count-order-by-aggregate.input';
import { CostMonthlyByRegionAvgOrderByAggregateInput } from './cost-monthly-by-region-avg-order-by-aggregate.input';
import { CostMonthlyByRegionMaxOrderByAggregateInput } from './cost-monthly-by-region-max-order-by-aggregate.input';
import { CostMonthlyByRegionMinOrderByAggregateInput } from './cost-monthly-by-region-min-order-by-aggregate.input';
import { CostMonthlyByRegionSumOrderByAggregateInput } from './cost-monthly-by-region-sum-order-by-aggregate.input';

@InputType()
export class CostMonthlyByRegionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    regionName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    date?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    amount?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    amountInUsd?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    currencyUnit?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CostMonthlyByRegionCountOrderByAggregateInput, {nullable:true})
    _count?: CostMonthlyByRegionCountOrderByAggregateInput;

    @Field(() => CostMonthlyByRegionAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostMonthlyByRegionAvgOrderByAggregateInput;

    @Field(() => CostMonthlyByRegionMaxOrderByAggregateInput, {nullable:true})
    _max?: CostMonthlyByRegionMaxOrderByAggregateInput;

    @Field(() => CostMonthlyByRegionMinOrderByAggregateInput, {nullable:true})
    _min?: CostMonthlyByRegionMinOrderByAggregateInput;

    @Field(() => CostMonthlyByRegionSumOrderByAggregateInput, {nullable:true})
    _sum?: CostMonthlyByRegionSumOrderByAggregateInput;
}
