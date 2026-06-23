import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostMonthlyByZoneCountOrderByAggregateInput } from './cost-monthly-by-zone-count-order-by-aggregate.input';
import { CostMonthlyByZoneAvgOrderByAggregateInput } from './cost-monthly-by-zone-avg-order-by-aggregate.input';
import { CostMonthlyByZoneMaxOrderByAggregateInput } from './cost-monthly-by-zone-max-order-by-aggregate.input';
import { CostMonthlyByZoneMinOrderByAggregateInput } from './cost-monthly-by-zone-min-order-by-aggregate.input';
import { CostMonthlyByZoneSumOrderByAggregateInput } from './cost-monthly-by-zone-sum-order-by-aggregate.input';

@InputType()
export class CostMonthlyByZoneOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    zoneId?: keyof typeof SortOrder;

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

    @Field(() => CostMonthlyByZoneCountOrderByAggregateInput, {nullable:true})
    _count?: CostMonthlyByZoneCountOrderByAggregateInput;

    @Field(() => CostMonthlyByZoneAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostMonthlyByZoneAvgOrderByAggregateInput;

    @Field(() => CostMonthlyByZoneMaxOrderByAggregateInput, {nullable:true})
    _max?: CostMonthlyByZoneMaxOrderByAggregateInput;

    @Field(() => CostMonthlyByZoneMinOrderByAggregateInput, {nullable:true})
    _min?: CostMonthlyByZoneMinOrderByAggregateInput;

    @Field(() => CostMonthlyByZoneSumOrderByAggregateInput, {nullable:true})
    _sum?: CostMonthlyByZoneSumOrderByAggregateInput;
}
