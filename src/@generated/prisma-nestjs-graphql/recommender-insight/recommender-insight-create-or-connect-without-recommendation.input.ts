import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateWithoutRecommendationInput } from './recommender-insight-create-without-recommendation.input';

@InputType()
export class RecommenderInsightCreateOrConnectWithoutRecommendationInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightCreateWithoutRecommendationInput, {nullable:false})
    @Type(() => RecommenderInsightCreateWithoutRecommendationInput)
    create!: RecommenderInsightCreateWithoutRecommendationInput;
}
