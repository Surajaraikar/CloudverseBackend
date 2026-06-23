import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationState } from './recommendation-state.enum';
import { NestedEnumRecommendationStateFilter } from './nested-enum-recommendation-state-filter.input';

@InputType()
export class EnumRecommendationStateFilter {

    @Field(() => RecommendationState, {nullable:true})
    equals?: keyof typeof RecommendationState;

    @Field(() => [RecommendationState], {nullable:true})
    in?: Array<keyof typeof RecommendationState>;

    @Field(() => [RecommendationState], {nullable:true})
    notIn?: Array<keyof typeof RecommendationState>;

    @Field(() => NestedEnumRecommendationStateFilter, {nullable:true})
    not?: NestedEnumRecommendationStateFilter;
}
