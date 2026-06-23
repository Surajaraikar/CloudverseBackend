import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateWithoutRecommenderInsightInput } from './recommendation-update-without-recommender-insight.input';

@InputType()
export class RecommendationUpdateWithWhereUniqueWithoutRecommenderInsightInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationUpdateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => RecommendationUpdateWithoutRecommenderInsightInput)
    data!: RecommendationUpdateWithoutRecommenderInsightInput;
}
