import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { StatisticDailyCountOrderByAggregateInput } from './statistic-daily-count-order-by-aggregate.input';
import { StatisticDailyAvgOrderByAggregateInput } from './statistic-daily-avg-order-by-aggregate.input';
import { StatisticDailyMaxOrderByAggregateInput } from './statistic-daily-max-order-by-aggregate.input';
import { StatisticDailyMinOrderByAggregateInput } from './statistic-daily-min-order-by-aggregate.input';
import { StatisticDailySumOrderByAggregateInput } from './statistic-daily-sum-order-by-aggregate.input';

@InputType()
export class StatisticDailyOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    date?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    value?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    unit?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    jobInfoId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    integrationId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => StatisticDailyCountOrderByAggregateInput, {nullable:true})
    _count?: StatisticDailyCountOrderByAggregateInput;

    @Field(() => StatisticDailyAvgOrderByAggregateInput, {nullable:true})
    _avg?: StatisticDailyAvgOrderByAggregateInput;

    @Field(() => StatisticDailyMaxOrderByAggregateInput, {nullable:true})
    _max?: StatisticDailyMaxOrderByAggregateInput;

    @Field(() => StatisticDailyMinOrderByAggregateInput, {nullable:true})
    _min?: StatisticDailyMinOrderByAggregateInput;

    @Field(() => StatisticDailySumOrderByAggregateInput, {nullable:true})
    _sum?: StatisticDailySumOrderByAggregateInput;
}
