import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationCreateWithoutRecommenderInsightInput } from './recommendation-create-without-recommender-insight.input';

@InputType()
export class RecommendationCreateOrConnectWithoutRecommenderInsightInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationCreateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutRecommenderInsightInput)
    create!: RecommendationCreateWithoutRecommenderInsightInput;
}
