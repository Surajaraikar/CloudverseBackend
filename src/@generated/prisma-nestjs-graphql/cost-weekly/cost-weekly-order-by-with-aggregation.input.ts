import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostWeeklyCountOrderByAggregateInput } from './cost-weekly-count-order-by-aggregate.input';
import { CostWeeklyAvgOrderByAggregateInput } from './cost-weekly-avg-order-by-aggregate.input';
import { CostWeeklyMaxOrderByAggregateInput } from './cost-weekly-max-order-by-aggregate.input';
import { CostWeeklyMinOrderByAggregateInput } from './cost-weekly-min-order-by-aggregate.input';
import { CostWeeklySumOrderByAggregateInput } from './cost-weekly-sum-order-by-aggregate.input';

@InputType()
export class CostWeeklyOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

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

    @Field(() => CostWeeklyCountOrderByAggregateInput, {nullable:true})
    _count?: CostWeeklyCountOrderByAggregateInput;

    @Field(() => CostWeeklyAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostWeeklyAvgOrderByAggregateInput;

    @Field(() => CostWeeklyMaxOrderByAggregateInput, {nullable:true})
    _max?: CostWeeklyMaxOrderByAggregateInput;

    @Field(() => CostWeeklyMinOrderByAggregateInput, {nullable:true})
    _min?: CostWeeklyMinOrderByAggregateInput;

    @Field(() => CostWeeklySumOrderByAggregateInput, {nullable:true})
    _sum?: CostWeeklySumOrderByAggregateInput;
}
