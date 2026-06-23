import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostMonthlyByResourceTypeCountOrderByAggregateInput } from './cost-monthly-by-resource-type-count-order-by-aggregate.input';
import { CostMonthlyByResourceTypeAvgOrderByAggregateInput } from './cost-monthly-by-resource-type-avg-order-by-aggregate.input';
import { CostMonthlyByResourceTypeMaxOrderByAggregateInput } from './cost-monthly-by-resource-type-max-order-by-aggregate.input';
import { CostMonthlyByResourceTypeMinOrderByAggregateInput } from './cost-monthly-by-resource-type-min-order-by-aggregate.input';
import { CostMonthlyByResourceTypeSumOrderByAggregateInput } from './cost-monthly-by-resource-type-sum-order-by-aggregate.input';

@InputType()
export class CostMonthlyByResourceTypeOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceTypeName?: keyof typeof SortOrder;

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

    @Field(() => CostMonthlyByResourceTypeCountOrderByAggregateInput, {nullable:true})
    _count?: CostMonthlyByResourceTypeCountOrderByAggregateInput;

    @Field(() => CostMonthlyByResourceTypeAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostMonthlyByResourceTypeAvgOrderByAggregateInput;

    @Field(() => CostMonthlyByResourceTypeMaxOrderByAggregateInput, {nullable:true})
    _max?: CostMonthlyByResourceTypeMaxOrderByAggregateInput;

    @Field(() => CostMonthlyByResourceTypeMinOrderByAggregateInput, {nullable:true})
    _min?: CostMonthlyByResourceTypeMinOrderByAggregateInput;

    @Field(() => CostMonthlyByResourceTypeSumOrderByAggregateInput, {nullable:true})
    _sum?: CostMonthlyByResourceTypeSumOrderByAggregateInput;
}
