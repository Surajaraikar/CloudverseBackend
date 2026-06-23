import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightUpdateWithoutRecommendationInput } from './recommender-insight-update-without-recommendation.input';

@InputType()
export class RecommenderInsightUpdateWithWhereUniqueWithoutRecommendationInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightUpdateWithoutRecommendationInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateWithoutRecommendationInput)
    data!: RecommenderInsightUpdateWithoutRecommendationInput;
}
