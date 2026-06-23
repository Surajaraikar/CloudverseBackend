import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostDailyByResourceTypeCountOrderByAggregateInput } from './cost-daily-by-resource-type-count-order-by-aggregate.input';
import { CostDailyByResourceTypeAvgOrderByAggregateInput } from './cost-daily-by-resource-type-avg-order-by-aggregate.input';
import { CostDailyByResourceTypeMaxOrderByAggregateInput } from './cost-daily-by-resource-type-max-order-by-aggregate.input';
import { CostDailyByResourceTypeMinOrderByAggregateInput } from './cost-daily-by-resource-type-min-order-by-aggregate.input';
import { CostDailyByResourceTypeSumOrderByAggregateInput } from './cost-daily-by-resource-type-sum-order-by-aggregate.input';

@InputType()
export class CostDailyByResourceTypeOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceTypeName?: keyof typeof SortOrder;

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

    @Field(() => CostDailyByResourceTypeCountOrderByAggregateInput, {nullable:true})
    _count?: CostDailyByResourceTypeCountOrderByAggregateInput;

    @Field(() => CostDailyByResourceTypeAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostDailyByResourceTypeAvgOrderByAggregateInput;

    @Field(() => CostDailyByResourceTypeMaxOrderByAggregateInput, {nullable:true})
    _max?: CostDailyByResourceTypeMaxOrderByAggregateInput;

    @Field(() => CostDailyByResourceTypeMinOrderByAggregateInput, {nullable:true})
    _min?: CostDailyByResourceTypeMinOrderByAggregateInput;

    @Field(() => CostDailyByResourceTypeSumOrderByAggregateInput, {nullable:true})
    _sum?: CostDailyByResourceTypeSumOrderByAggregateInput;
}
