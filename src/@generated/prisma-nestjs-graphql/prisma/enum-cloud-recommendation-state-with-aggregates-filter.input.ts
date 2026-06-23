import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CloudRecommendationState } from './cloud-recommendation-state.enum';
import { NestedEnumCloudRecommendationStateWithAggregatesFilter } from './nested-enum-cloud-recommendation-state-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCloudRecommendationStateFilter } from './nested-enum-cloud-recommendation-state-filter.input';

@InputType()
export class EnumCloudRecommendationStateWithAggregatesFilter {

    @Field(() => CloudRecommendationState, {nullable:true})
    equals?: keyof typeof CloudRecommendationState;

    @Field(() => [CloudRecommendationState], {nullable:true})
    in?: Array<keyof typeof CloudRecommendationState>;

    @Field(() => [CloudRecommendationState], {nullable:true})
    notIn?: Array<keyof typeof CloudRecommendationState>;

    @Field(() => NestedEnumCloudRecommendationStateWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCloudRecommendationStateWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCloudRecommendationStateFilter, {nullable:true})
    _min?: NestedEnumCloudRecommendationStateFilter;

    @Field(() => NestedEnumCloudRecommendationStateFilter, {nullable:true})
    _max?: NestedEnumCloudRecommendationStateFilter;
}
