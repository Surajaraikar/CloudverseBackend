import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostWeeklyByRegionCountOrderByAggregateInput } from './cost-weekly-by-region-count-order-by-aggregate.input';
import { CostWeeklyByRegionAvgOrderByAggregateInput } from './cost-weekly-by-region-avg-order-by-aggregate.input';
import { CostWeeklyByRegionMaxOrderByAggregateInput } from './cost-weekly-by-region-max-order-by-aggregate.input';
import { CostWeeklyByRegionMinOrderByAggregateInput } from './cost-weekly-by-region-min-order-by-aggregate.input';
import { CostWeeklyByRegionSumOrderByAggregateInput } from './cost-weekly-by-region-sum-order-by-aggregate.input';

@InputType()
export class CostWeeklyByRegionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    regionName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    weekOfYear?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    year?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    startDate?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endDate?: keyof typeof SortOrder;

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

    @Field(() => CostWeeklyByRegionCountOrderByAggregateInput, {nullable:true})
    _count?: CostWeeklyByRegionCountOrderByAggregateInput;

    @Field(() => CostWeeklyByRegionAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostWeeklyByRegionAvgOrderByAggregateInput;

    @Field(() => CostWeeklyByRegionMaxOrderByAggregateInput, {nullable:true})
    _max?: CostWeeklyByRegionMaxOrderByAggregateInput;

    @Field(() => CostWeeklyByRegionMinOrderByAggregateInput, {nullable:true})
    _min?: CostWeeklyByRegionMinOrderByAggregateInput;

    @Field(() => CostWeeklyByRegionSumOrderByAggregateInput, {nullable:true})
    _sum?: CostWeeklyByRegionSumOrderByAggregateInput;
}
