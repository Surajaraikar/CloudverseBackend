import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostWeeklyByDepartmentCountOrderByAggregateInput } from './cost-weekly-by-department-count-order-by-aggregate.input';
import { CostWeeklyByDepartmentAvgOrderByAggregateInput } from './cost-weekly-by-department-avg-order-by-aggregate.input';
import { CostWeeklyByDepartmentMaxOrderByAggregateInput } from './cost-weekly-by-department-max-order-by-aggregate.input';
import { CostWeeklyByDepartmentMinOrderByAggregateInput } from './cost-weekly-by-department-min-order-by-aggregate.input';
import { CostWeeklyByDepartmentSumOrderByAggregateInput } from './cost-weekly-by-department-sum-order-by-aggregate.input';

@InputType()
export class CostWeeklyByDepartmentOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    department?: keyof typeof SortOrder;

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

    @Field(() => CostWeeklyByDepartmentCountOrderByAggregateInput, {nullable:true})
    _count?: CostWeeklyByDepartmentCountOrderByAggregateInput;

    @Field(() => CostWeeklyByDepartmentAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostWeeklyByDepartmentAvgOrderByAggregateInput;

    @Field(() => CostWeeklyByDepartmentMaxOrderByAggregateInput, {nullable:true})
    _max?: CostWeeklyByDepartmentMaxOrderByAggregateInput;

    @Field(() => CostWeeklyByDepartmentMinOrderByAggregateInput, {nullable:true})
    _min?: CostWeeklyByDepartmentMinOrderByAggregateInput;

    @Field(() => CostWeeklyByDepartmentSumOrderByAggregateInput, {nullable:true})
    _sum?: CostWeeklyByDepartmentSumOrderByAggregateInput;
}
