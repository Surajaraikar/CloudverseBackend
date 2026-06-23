import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateWithoutRecommenderInsightInput } from './recommendation-create-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { RecommendationCreateOrConnectWithoutRecommenderInsightInput } from './recommendation-create-or-connect-without-recommender-insight.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';

@InputType()
export class RecommendationUncheckedCreateNestedManyWithoutRecommenderInsightInput {

    @Field(() => [RecommendationCreateWithoutRecommenderInsightInput], {nullable:true})
    @Type(() => RecommendationCreateWithoutRecommenderInsightInput)
    create?: Array<RecommendationCreateWithoutRecommenderInsightInput>;

    @Field(() => [RecommendationCreateOrConnectWithoutRecommenderInsightInput], {nullable:true})
    @Type(() => RecommendationCreateOrConnectWithoutRecommenderInsightInput)
    connectOrCreate?: Array<RecommendationCreateOrConnectWithoutRecommenderInsightInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    connect?: Array<RecommendationWhereUniqueInput>;
}
