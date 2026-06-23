import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostDailyByDepartmentCountOrderByAggregateInput } from './cost-daily-by-department-count-order-by-aggregate.input';
import { CostDailyByDepartmentAvgOrderByAggregateInput } from './cost-daily-by-department-avg-order-by-aggregate.input';
import { CostDailyByDepartmentMaxOrderByAggregateInput } from './cost-daily-by-department-max-order-by-aggregate.input';
import { CostDailyByDepartmentMinOrderByAggregateInput } from './cost-daily-by-department-min-order-by-aggregate.input';
import { CostDailyByDepartmentSumOrderByAggregateInput } from './cost-daily-by-department-sum-order-by-aggregate.input';

@InputType()
export class CostDailyByDepartmentOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    department?: keyof typeof SortOrder;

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

    @Field(() => CostDailyByDepartmentCountOrderByAggregateInput, {nullable:true})
    _count?: CostDailyByDepartmentCountOrderByAggregateInput;

    @Field(() => CostDailyByDepartmentAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostDailyByDepartmentAvgOrderByAggregateInput;

    @Field(() => CostDailyByDepartmentMaxOrderByAggregateInput, {nullable:true})
    _max?: CostDailyByDepartmentMaxOrderByAggregateInput;

    @Field(() => CostDailyByDepartmentMinOrderByAggregateInput, {nullable:true})
    _min?: CostDailyByDepartmentMinOrderByAggregateInput;

    @Field(() => CostDailyByDepartmentSumOrderByAggregateInput, {nullable:true})
    _sum?: CostDailyByDepartmentSumOrderByAggregateInput;
}
