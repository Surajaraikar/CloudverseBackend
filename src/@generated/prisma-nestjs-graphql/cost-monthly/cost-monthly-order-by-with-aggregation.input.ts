import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostMonthlyCountOrderByAggregateInput } from './cost-monthly-count-order-by-aggregate.input';
import { CostMonthlyAvgOrderByAggregateInput } from './cost-monthly-avg-order-by-aggregate.input';
import { CostMonthlyMaxOrderByAggregateInput } from './cost-monthly-max-order-by-aggregate.input';
import { CostMonthlyMinOrderByAggregateInput } from './cost-monthly-min-order-by-aggregate.input';
import { CostMonthlySumOrderByAggregateInput } from './cost-monthly-sum-order-by-aggregate.input';

@InputType()
export class CostMonthlyOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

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

    @Field(() => CostMonthlyCountOrderByAggregateInput, {nullable:true})
    _count?: CostMonthlyCountOrderByAggregateInput;

    @Field(() => CostMonthlyAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostMonthlyAvgOrderByAggregateInput;

    @Field(() => CostMonthlyMaxOrderByAggregateInput, {nullable:true})
    _max?: CostMonthlyMaxOrderByAggregateInput;

    @Field(() => CostMonthlyMinOrderByAggregateInput, {nullable:true})
    _min?: CostMonthlyMinOrderByAggregateInput;

    @Field(() => CostMonthlySumOrderByAggregateInput, {nullable:true})
    _sum?: CostMonthlySumOrderByAggregateInput;
}
