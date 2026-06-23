import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostQuarterlyCountOrderByAggregateInput } from './cost-quarterly-count-order-by-aggregate.input';
import { CostQuarterlyAvgOrderByAggregateInput } from './cost-quarterly-avg-order-by-aggregate.input';
import { CostQuarterlyMaxOrderByAggregateInput } from './cost-quarterly-max-order-by-aggregate.input';
import { CostQuarterlyMinOrderByAggregateInput } from './cost-quarterly-min-order-by-aggregate.input';
import { CostQuarterlySumOrderByAggregateInput } from './cost-quarterly-sum-order-by-aggregate.input';

@InputType()
export class CostQuarterlyOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    quarterOfYear?: keyof typeof SortOrder;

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

    @Field(() => CostQuarterlyCountOrderByAggregateInput, {nullable:true})
    _count?: CostQuarterlyCountOrderByAggregateInput;

    @Field(() => CostQuarterlyAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostQuarterlyAvgOrderByAggregateInput;

    @Field(() => CostQuarterlyMaxOrderByAggregateInput, {nullable:true})
    _max?: CostQuarterlyMaxOrderByAggregateInput;

    @Field(() => CostQuarterlyMinOrderByAggregateInput, {nullable:true})
    _min?: CostQuarterlyMinOrderByAggregateInput;

    @Field(() => CostQuarterlySumOrderByAggregateInput, {nullable:true})
    _sum?: CostQuarterlySumOrderByAggregateInput;
}
