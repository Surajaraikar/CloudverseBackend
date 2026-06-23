import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateWithoutRecommendationInput } from './recommender-insight-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateOrConnectWithoutRecommendationInput } from './recommender-insight-create-or-connect-without-recommendation.input';
import { RecommenderInsightUpsertWithWhereUniqueWithoutRecommendationInput } from './recommender-insight-upsert-with-where-unique-without-recommendation.input';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { RecommenderInsightUpdateWithWhereUniqueWithoutRecommendationInput } from './recommender-insight-update-with-where-unique-without-recommendation.input';
import { RecommenderInsightUpdateManyWithWhereWithoutRecommendationInput } from './recommender-insight-update-many-with-where-without-recommendation.input';
import { RecommenderInsightScalarWhereInput } from './recommender-insight-scalar-where.input';

@InputType()
export class RecommenderInsightUncheckedUpdateManyWithoutRecommendationNestedInput {

    @Field(() => [RecommenderInsightCreateWithoutRecommendationInput], {nullable:true})
    @Type(() => RecommenderInsightCreateWithoutRecommendationInput)
    create?: Array<RecommenderInsightCreateWithoutRecommendationInput>;

    @Field(() => [RecommenderInsightCreateOrConnectWithoutRecommendationInput], {nullable:true})
    @Type(() => RecommenderInsightCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: Array<RecommenderInsightCreateOrConnectWithoutRecommendationInput>;

    @Field(() => [RecommenderInsightUpsertWithWhereUniqueWithoutRecommendationInput], {nullable:true})
    @Type(() => RecommenderInsightUpsertWithWhereUniqueWithoutRecommendationInput)
    upsert?: Array<RecommenderInsightUpsertWithWhereUniqueWithoutRecommendationInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    set?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    disconnect?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    delete?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    connect?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightUpdateWithWhereUniqueWithoutRecommendationInput], {nullable:true})
    @Type(() => RecommenderInsightUpdateWithWhereUniqueWithoutRecommendationInput)
    update?: Array<RecommenderInsightUpdateWithWhereUniqueWithoutRecommendationInput>;

    @Field(() => [RecommenderInsightUpdateManyWithWhereWithoutRecommendationInput], {nullable:true})
    @Type(() => RecommenderInsightUpdateManyWithWhereWithoutRecommendationInput)
    updateMany?: Array<RecommenderInsightUpdateManyWithWhereWithoutRecommendationInput>;

    @Field(() => [RecommenderInsightScalarWhereInput], {nullable:true})
    @Type(() => RecommenderInsightScalarWhereInput)
    deleteMany?: Array<RecommenderInsightScalarWhereInput>;
}
