import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostDailyByZoneCountOrderByAggregateInput } from './cost-daily-by-zone-count-order-by-aggregate.input';
import { CostDailyByZoneAvgOrderByAggregateInput } from './cost-daily-by-zone-avg-order-by-aggregate.input';
import { CostDailyByZoneMaxOrderByAggregateInput } from './cost-daily-by-zone-max-order-by-aggregate.input';
import { CostDailyByZoneMinOrderByAggregateInput } from './cost-daily-by-zone-min-order-by-aggregate.input';
import { CostDailyByZoneSumOrderByAggregateInput } from './cost-daily-by-zone-sum-order-by-aggregate.input';

@InputType()
export class CostDailyByZoneOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    zoneId?: keyof typeof SortOrder;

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

    @Field(() => CostDailyByZoneCountOrderByAggregateInput, {nullable:true})
    _count?: CostDailyByZoneCountOrderByAggregateInput;

    @Field(() => CostDailyByZoneAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostDailyByZoneAvgOrderByAggregateInput;

    @Field(() => CostDailyByZoneMaxOrderByAggregateInput, {nullable:true})
    _max?: CostDailyByZoneMaxOrderByAggregateInput;

    @Field(() => CostDailyByZoneMinOrderByAggregateInput, {nullable:true})
    _min?: CostDailyByZoneMinOrderByAggregateInput;

    @Field(() => CostDailyByZoneSumOrderByAggregateInput, {nullable:true})
    _sum?: CostDailyByZoneSumOrderByAggregateInput;
}
