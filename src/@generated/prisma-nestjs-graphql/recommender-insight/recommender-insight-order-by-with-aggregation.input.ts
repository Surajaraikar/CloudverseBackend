import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { RecommenderInsightCountOrderByAggregateInput } from './recommender-insight-count-order-by-aggregate.input';
import { RecommenderInsightAvgOrderByAggregateInput } from './recommender-insight-avg-order-by-aggregate.input';
import { RecommenderInsightMaxOrderByAggregateInput } from './recommender-insight-max-order-by-aggregate.input';
import { RecommenderInsightMinOrderByAggregateInput } from './recommender-insight-min-order-by-aggregate.input';
import { RecommenderInsightSumOrderByAggregateInput } from './recommender-insight-sum-order-by-aggregate.input';

@InputType()
export class RecommenderInsightOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    name?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    description?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    category?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    state?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    insightSubtype?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    severity?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    location?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    variant?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    recommenderInsightCloudId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    resourceDataId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => RecommenderInsightCountOrderByAggregateInput, {nullable:true})
    _count?: RecommenderInsightCountOrderByAggregateInput;

    @Field(() => RecommenderInsightAvgOrderByAggregateInput, {nullable:true})
    _avg?: RecommenderInsightAvgOrderByAggregateInput;

    @Field(() => RecommenderInsightMaxOrderByAggregateInput, {nullable:true})
    _max?: RecommenderInsightMaxOrderByAggregateInput;

    @Field(() => RecommenderInsightMinOrderByAggregateInput, {nullable:true})
    _min?: RecommenderInsightMinOrderByAggregateInput;

    @Field(() => RecommenderInsightSumOrderByAggregateInput, {nullable:true})
    _sum?: RecommenderInsightSumOrderByAggregateInput;
}
