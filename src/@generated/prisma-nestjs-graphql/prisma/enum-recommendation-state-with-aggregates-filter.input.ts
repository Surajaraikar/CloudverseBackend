import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationState } from './recommendation-state.enum';
import { NestedEnumRecommendationStateWithAggregatesFilter } from './nested-enum-recommendation-state-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumRecommendationStateFilter } from './nested-enum-recommendation-state-filter.input';

@InputType()
export class EnumRecommendationStateWithAggregatesFilter {

    @Field(() => RecommendationState, {nullable:true})
    equals?: keyof typeof RecommendationState;

    @Field(() => [RecommendationState], {nullable:true})
    in?: Array<keyof typeof RecommendationState>;

    @Field(() => [RecommendationState], {nullable:true})
    notIn?: Array<keyof typeof RecommendationState>;

    @Field(() => NestedEnumRecommendationStateWithAggregatesFilter, {nullable:true})
    not?: NestedEnumRecommendationStateWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumRecommendationStateFilter, {nullable:true})
    _min?: NestedEnumRecommendationStateFilter;

    @Field(() => NestedEnumRecommendationStateFilter, {nullable:true})
    _max?: NestedEnumRecommendationStateFilter;
}
