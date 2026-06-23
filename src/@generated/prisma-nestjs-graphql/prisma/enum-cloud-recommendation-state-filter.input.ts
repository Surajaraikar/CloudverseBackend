import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CloudRecommendationState } from './cloud-recommendation-state.enum';
import { NestedEnumCloudRecommendationStateFilter } from './nested-enum-cloud-recommendation-state-filter.input';

@InputType()
export class EnumCloudRecommendationStateFilter {

    @Field(() => CloudRecommendationState, {nullable:true})
    equals?: keyof typeof CloudRecommendationState;

    @Field(() => [CloudRecommendationState], {nullable:true})
    in?: Array<keyof typeof CloudRecommendationState>;

    @Field(() => [CloudRecommendationState], {nullable:true})
    notIn?: Array<keyof typeof CloudRecommendationState>;

    @Field(() => NestedEnumCloudRecommendationStateFilter, {nullable:true})
    not?: NestedEnumCloudRecommendationStateFilter;
}
