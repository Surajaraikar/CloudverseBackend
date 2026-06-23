import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostWeeklyByResourceTypeCountOrderByAggregateInput } from './cost-weekly-by-resource-type-count-order-by-aggregate.input';
import { CostWeeklyByResourceTypeAvgOrderByAggregateInput } from './cost-weekly-by-resource-type-avg-order-by-aggregate.input';
import { CostWeeklyByResourceTypeMaxOrderByAggregateInput } from './cost-weekly-by-resource-type-max-order-by-aggregate.input';
import { CostWeeklyByResourceTypeMinOrderByAggregateInput } from './cost-weekly-by-resource-type-min-order-by-aggregate.input';
import { CostWeeklyByResourceTypeSumOrderByAggregateInput } from './cost-weekly-by-resource-type-sum-order-by-aggregate.input';

@InputType()
export class CostWeeklyByResourceTypeOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceTypeName?: keyof typeof SortOrder;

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

    @Field(() => CostWeeklyByResourceTypeCountOrderByAggregateInput, {nullable:true})
    _count?: CostWeeklyByResourceTypeCountOrderByAggregateInput;

    @Field(() => CostWeeklyByResourceTypeAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostWeeklyByResourceTypeAvgOrderByAggregateInput;

    @Field(() => CostWeeklyByResourceTypeMaxOrderByAggregateInput, {nullable:true})
    _max?: CostWeeklyByResourceTypeMaxOrderByAggregateInput;

    @Field(() => CostWeeklyByResourceTypeMinOrderByAggregateInput, {nullable:true})
    _min?: CostWeeklyByResourceTypeMinOrderByAggregateInput;

    @Field(() => CostWeeklyByResourceTypeSumOrderByAggregateInput, {nullable:true})
    _sum?: CostWeeklyByResourceTypeSumOrderByAggregateInput;
}
