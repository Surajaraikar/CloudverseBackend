import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { RecommendationCountOrderByAggregateInput } from './recommendation-count-order-by-aggregate.input';
import { RecommendationAvgOrderByAggregateInput } from './recommendation-avg-order-by-aggregate.input';
import { RecommendationMaxOrderByAggregateInput } from './recommendation-max-order-by-aggregate.input';
import { RecommendationMinOrderByAggregateInput } from './recommendation-min-order-by-aggregate.input';
import { RecommendationSumOrderByAggregateInput } from './recommendation-sum-order-by-aggregate.input';

@InputType()
export class RecommendationOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    title?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    description?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    resourceDataId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    regionId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    recommendationCloudId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    priority?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    potentialSaving?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    currencyUnit?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    cloudState?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    state?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    location?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    action?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    category?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reason?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    durationInSecond?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    lastRefreshTime?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    displayResourceConsoleUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    resourceConsoleUrl?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    variant?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => RecommendationCountOrderByAggregateInput, {nullable:true})
    _count?: RecommendationCountOrderByAggregateInput;

    @Field(() => RecommendationAvgOrderByAggregateInput, {nullable:true})
    _avg?: RecommendationAvgOrderByAggregateInput;

    @Field(() => RecommendationMaxOrderByAggregateInput, {nullable:true})
    _max?: RecommendationMaxOrderByAggregateInput;

    @Field(() => RecommendationMinOrderByAggregateInput, {nullable:true})
    _min?: RecommendationMinOrderByAggregateInput;

    @Field(() => RecommendationSumOrderByAggregateInput, {nullable:true})
    _sum?: RecommendationSumOrderByAggregateInput;
}
