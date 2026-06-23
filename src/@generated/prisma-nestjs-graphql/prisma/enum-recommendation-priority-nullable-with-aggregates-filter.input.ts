import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationPriority } from './recommendation-priority.enum';
import { NestedEnumRecommendationPriorityNullableWithAggregatesFilter } from './nested-enum-recommendation-priority-nullable-with-aggregates-filter.input';
import { NestedIntNullableFilter } from './nested-int-nullable-filter.input';
import { NestedEnumRecommendationPriorityNullableFilter } from './nested-enum-recommendation-priority-nullable-filter.input';

@InputType()
export class EnumRecommendationPriorityNullableWithAggregatesFilter {

    @Field(() => RecommendationPriority, {nullable:true})
    equals?: keyof typeof RecommendationPriority;

    @Field(() => [RecommendationPriority], {nullable:true})
    in?: Array<keyof typeof RecommendationPriority>;

    @Field(() => [RecommendationPriority], {nullable:true})
    notIn?: Array<keyof typeof RecommendationPriority>;

    @Field(() => NestedEnumRecommendationPriorityNullableWithAggregatesFilter, {nullable:true})
    not?: NestedEnumRecommendationPriorityNullableWithAggregatesFilter;

    @Field(() => NestedIntNullableFilter, {nullable:true})
    _count?: NestedIntNullableFilter;

    @Field(() => NestedEnumRecommendationPriorityNullableFilter, {nullable:true})
    _min?: NestedEnumRecommendationPriorityNullableFilter;

    @Field(() => NestedEnumRecommendationPriorityNullableFilter, {nullable:true})
    _max?: NestedEnumRecommendationPriorityNullableFilter;
}
