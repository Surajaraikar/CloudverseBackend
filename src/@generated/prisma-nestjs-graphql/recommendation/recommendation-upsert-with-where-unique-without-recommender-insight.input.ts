import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateWithoutRecommenderInsightInput } from './recommendation-update-without-recommender-insight.input';
import { RecommendationCreateWithoutRecommenderInsightInput } from './recommendation-create-without-recommender-insight.input';

@InputType()
export class RecommendationUpsertWithWhereUniqueWithoutRecommenderInsightInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationUpdateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => RecommendationUpdateWithoutRecommenderInsightInput)
    update!: RecommendationUpdateWithoutRecommenderInsightInput;

    @Field(() => RecommendationCreateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutRecommenderInsightInput)
    create!: RecommendationCreateWithoutRecommenderInsightInput;
}
