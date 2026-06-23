import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostWeeklyByZoneCountOrderByAggregateInput } from './cost-weekly-by-zone-count-order-by-aggregate.input';
import { CostWeeklyByZoneAvgOrderByAggregateInput } from './cost-weekly-by-zone-avg-order-by-aggregate.input';
import { CostWeeklyByZoneMaxOrderByAggregateInput } from './cost-weekly-by-zone-max-order-by-aggregate.input';
import { CostWeeklyByZoneMinOrderByAggregateInput } from './cost-weekly-by-zone-min-order-by-aggregate.input';
import { CostWeeklyByZoneSumOrderByAggregateInput } from './cost-weekly-by-zone-sum-order-by-aggregate.input';

@InputType()
export class CostWeeklyByZoneOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    zoneId?: keyof typeof SortOrder;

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

    @Field(() => CostWeeklyByZoneCountOrderByAggregateInput, {nullable:true})
    _count?: CostWeeklyByZoneCountOrderByAggregateInput;

    @Field(() => CostWeeklyByZoneAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostWeeklyByZoneAvgOrderByAggregateInput;

    @Field(() => CostWeeklyByZoneMaxOrderByAggregateInput, {nullable:true})
    _max?: CostWeeklyByZoneMaxOrderByAggregateInput;

    @Field(() => CostWeeklyByZoneMinOrderByAggregateInput, {nullable:true})
    _min?: CostWeeklyByZoneMinOrderByAggregateInput;

    @Field(() => CostWeeklyByZoneSumOrderByAggregateInput, {nullable:true})
    _sum?: CostWeeklyByZoneSumOrderByAggregateInput;
}
