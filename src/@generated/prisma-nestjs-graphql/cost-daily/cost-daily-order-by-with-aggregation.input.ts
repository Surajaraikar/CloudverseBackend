import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostDailyCountOrderByAggregateInput } from './cost-daily-count-order-by-aggregate.input';
import { CostDailyAvgOrderByAggregateInput } from './cost-daily-avg-order-by-aggregate.input';
import { CostDailyMaxOrderByAggregateInput } from './cost-daily-max-order-by-aggregate.input';
import { CostDailyMinOrderByAggregateInput } from './cost-daily-min-order-by-aggregate.input';
import { CostDailySumOrderByAggregateInput } from './cost-daily-sum-order-by-aggregate.input';

@InputType()
export class CostDailyOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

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

    @Field(() => CostDailyCountOrderByAggregateInput, {nullable:true})
    _count?: CostDailyCountOrderByAggregateInput;

    @Field(() => CostDailyAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostDailyAvgOrderByAggregateInput;

    @Field(() => CostDailyMaxOrderByAggregateInput, {nullable:true})
    _max?: CostDailyMaxOrderByAggregateInput;

    @Field(() => CostDailyMinOrderByAggregateInput, {nullable:true})
    _min?: CostDailyMinOrderByAggregateInput;

    @Field(() => CostDailySumOrderByAggregateInput, {nullable:true})
    _sum?: CostDailySumOrderByAggregateInput;
}
