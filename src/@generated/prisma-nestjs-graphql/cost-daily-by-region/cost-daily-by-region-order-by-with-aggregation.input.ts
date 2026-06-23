import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostDailyByRegionCountOrderByAggregateInput } from './cost-daily-by-region-count-order-by-aggregate.input';
import { CostDailyByRegionAvgOrderByAggregateInput } from './cost-daily-by-region-avg-order-by-aggregate.input';
import { CostDailyByRegionMaxOrderByAggregateInput } from './cost-daily-by-region-max-order-by-aggregate.input';
import { CostDailyByRegionMinOrderByAggregateInput } from './cost-daily-by-region-min-order-by-aggregate.input';
import { CostDailyByRegionSumOrderByAggregateInput } from './cost-daily-by-region-sum-order-by-aggregate.input';

@InputType()
export class CostDailyByRegionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    regionName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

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

    @Field(() => CostDailyByRegionCountOrderByAggregateInput, {nullable:true})
    _count?: CostDailyByRegionCountOrderByAggregateInput;

    @Field(() => CostDailyByRegionAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostDailyByRegionAvgOrderByAggregateInput;

    @Field(() => CostDailyByRegionMaxOrderByAggregateInput, {nullable:true})
    _max?: CostDailyByRegionMaxOrderByAggregateInput;

    @Field(() => CostDailyByRegionMinOrderByAggregateInput, {nullable:true})
    _min?: CostDailyByRegionMinOrderByAggregateInput;

    @Field(() => CostDailyByRegionSumOrderByAggregateInput, {nullable:true})
    _sum?: CostDailyByRegionSumOrderByAggregateInput;
}
