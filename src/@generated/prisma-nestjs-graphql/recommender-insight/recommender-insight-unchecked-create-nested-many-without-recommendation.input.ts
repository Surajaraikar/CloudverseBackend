import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateWithoutRecommendationInput } from './recommender-insight-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateOrConnectWithoutRecommendationInput } from './recommender-insight-create-or-connect-without-recommendation.input';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';

@InputType()
export class RecommenderInsightUncheckedCreateNestedManyWithoutRecommendationInput {

    @Field(() => [RecommenderInsightCreateWithoutRecommendationInput], {nullable:true})
    @Type(() => RecommenderInsightCreateWithoutRecommendationInput)
    create?: Array<RecommenderInsightCreateWithoutRecommendationInput>;

    @Field(() => [RecommenderInsightCreateOrConnectWithoutRecommendationInput], {nullable:true})
    @Type(() => RecommenderInsightCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: Array<RecommenderInsightCreateOrConnectWithoutRecommendationInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    connect?: Array<RecommenderInsightWhereUniqueInput>;
}
