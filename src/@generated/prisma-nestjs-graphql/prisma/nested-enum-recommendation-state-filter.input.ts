import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationState } from './recommendation-state.enum';

@InputType()
export class NestedEnumRecommendationStateFilter {

    @Field(() => RecommendationState, {nullable:true})
    equals?: keyof typeof RecommendationState;

    @Field(() => [RecommendationState], {nullable:true})
    in?: Array<keyof typeof RecommendationState>;

    @Field(() => [RecommendationState], {nullable:true})
    notIn?: Array<keyof typeof RecommendationState>;

    @Field(() => NestedEnumRecommendationStateFilter, {nullable:true})
    not?: NestedEnumRecommendationStateFilter;
}
