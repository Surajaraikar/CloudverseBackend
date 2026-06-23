import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationType } from './recommendation-type.enum';
import { NestedEnumRecommendationTypeFilter } from './nested-enum-recommendation-type-filter.input';

@InputType()
export class EnumRecommendationTypeFilter {

    @Field(() => RecommendationType, {nullable:true})
    equals?: keyof typeof RecommendationType;

    @Field(() => [RecommendationType], {nullable:true})
    in?: Array<keyof typeof RecommendationType>;

    @Field(() => [RecommendationType], {nullable:true})
    notIn?: Array<keyof typeof RecommendationType>;

    @Field(() => NestedEnumRecommendationTypeFilter, {nullable:true})
    not?: NestedEnumRecommendationTypeFilter;
}
