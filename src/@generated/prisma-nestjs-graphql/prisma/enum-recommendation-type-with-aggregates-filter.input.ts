import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationType } from './recommendation-type.enum';
import { NestedEnumRecommendationTypeWithAggregatesFilter } from './nested-enum-recommendation-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumRecommendationTypeFilter } from './nested-enum-recommendation-type-filter.input';

@InputType()
export class EnumRecommendationTypeWithAggregatesFilter {

    @Field(() => RecommendationType, {nullable:true})
    equals?: keyof typeof RecommendationType;

    @Field(() => [RecommendationType], {nullable:true})
    in?: Array<keyof typeof RecommendationType>;

    @Field(() => [RecommendationType], {nullable:true})
    notIn?: Array<keyof typeof RecommendationType>;

    @Field(() => NestedEnumRecommendationTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumRecommendationTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumRecommendationTypeFilter, {nullable:true})
    _min?: NestedEnumRecommendationTypeFilter;

    @Field(() => NestedEnumRecommendationTypeFilter, {nullable:true})
    _max?: NestedEnumRecommendationTypeFilter;
}
