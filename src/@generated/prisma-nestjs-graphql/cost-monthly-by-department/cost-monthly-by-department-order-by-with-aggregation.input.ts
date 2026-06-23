import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostMonthlyByDepartmentCountOrderByAggregateInput } from './cost-monthly-by-department-count-order-by-aggregate.input';
import { CostMonthlyByDepartmentAvgOrderByAggregateInput } from './cost-monthly-by-department-avg-order-by-aggregate.input';
import { CostMonthlyByDepartmentMaxOrderByAggregateInput } from './cost-monthly-by-department-max-order-by-aggregate.input';
import { CostMonthlyByDepartmentMinOrderByAggregateInput } from './cost-monthly-by-department-min-order-by-aggregate.input';
import { CostMonthlyByDepartmentSumOrderByAggregateInput } from './cost-monthly-by-department-sum-order-by-aggregate.input';

@InputType()
export class CostMonthlyByDepartmentOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    department?: keyof typeof SortOrder;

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

    @Field(() => CostMonthlyByDepartmentCountOrderByAggregateInput, {nullable:true})
    _count?: CostMonthlyByDepartmentCountOrderByAggregateInput;

    @Field(() => CostMonthlyByDepartmentAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostMonthlyByDepartmentAvgOrderByAggregateInput;

    @Field(() => CostMonthlyByDepartmentMaxOrderByAggregateInput, {nullable:true})
    _max?: CostMonthlyByDepartmentMaxOrderByAggregateInput;

    @Field(() => CostMonthlyByDepartmentMinOrderByAggregateInput, {nullable:true})
    _min?: CostMonthlyByDepartmentMinOrderByAggregateInput;

    @Field(() => CostMonthlyByDepartmentSumOrderByAggregateInput, {nullable:true})
    _sum?: CostMonthlyByDepartmentSumOrderByAggregateInput;
}
