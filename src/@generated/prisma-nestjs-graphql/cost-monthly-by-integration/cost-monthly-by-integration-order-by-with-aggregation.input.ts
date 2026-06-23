import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CostMonthlyByIntegrationCountOrderByAggregateInput } from './cost-monthly-by-integration-count-order-by-aggregate.input';
import { CostMonthlyByIntegrationAvgOrderByAggregateInput } from './cost-monthly-by-integration-avg-order-by-aggregate.input';
import { CostMonthlyByIntegrationMaxOrderByAggregateInput } from './cost-monthly-by-integration-max-order-by-aggregate.input';
import { CostMonthlyByIntegrationMinOrderByAggregateInput } from './cost-monthly-by-integration-min-order-by-aggregate.input';
import { CostMonthlyByIntegrationSumOrderByAggregateInput } from './cost-monthly-by-integration-sum-order-by-aggregate.input';

@InputType()
export class CostMonthlyByIntegrationOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    integrationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    integrationName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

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

    @Field(() => CostMonthlyByIntegrationCountOrderByAggregateInput, {nullable:true})
    _count?: CostMonthlyByIntegrationCountOrderByAggregateInput;

    @Field(() => CostMonthlyByIntegrationAvgOrderByAggregateInput, {nullable:true})
    _avg?: CostMonthlyByIntegrationAvgOrderByAggregateInput;

    @Field(() => CostMonthlyByIntegrationMaxOrderByAggregateInput, {nullable:true})
    _max?: CostMonthlyByIntegrationMaxOrderByAggregateInput;

    @Field(() => CostMonthlyByIntegrationMinOrderByAggregateInput, {nullable:true})
    _min?: CostMonthlyByIntegrationMinOrderByAggregateInput;

    @Field(() => CostMonthlyByIntegrationSumOrderByAggregateInput, {nullable:true})
    _sum?: CostMonthlyByIntegrationSumOrderByAggregateInput;
}
