import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationPriority } from './recommendation-priority.enum';

@InputType()
export class NestedEnumRecommendationPriorityNullableFilter {

    @Field(() => RecommendationPriority, {nullable:true})
    equals?: keyof typeof RecommendationPriority;

    @Field(() => [RecommendationPriority], {nullable:true})
    in?: Array<keyof typeof RecommendationPriority>;

    @Field(() => [RecommendationPriority], {nullable:true})
    notIn?: Array<keyof typeof RecommendationPriority>;

    @Field(() => NestedEnumRecommendationPriorityNullableFilter, {nullable:true})
    not?: NestedEnumRecommendationPriorityNullableFilter;
}
