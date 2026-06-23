import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateWithoutRecommenderInsightInput } from './recommendation-create-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { RecommendationCreateOrConnectWithoutRecommenderInsightInput } from './recommendation-create-or-connect-without-recommender-insight.input';
import { RecommendationUpsertWithWhereUniqueWithoutRecommenderInsightInput } from './recommendation-upsert-with-where-unique-without-recommender-insight.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { RecommendationUpdateWithWhereUniqueWithoutRecommenderInsightInput } from './recommendation-update-with-where-unique-without-recommender-insight.input';
import { RecommendationUpdateManyWithWhereWithoutRecommenderInsightInput } from './recommendation-update-many-with-where-without-recommender-insight.input';
import { RecommendationScalarWhereInput } from './recommendation-scalar-where.input';

@InputType()
export class RecommendationUncheckedUpdateManyWithoutRecommenderInsightNestedInput {

    @Field(() => [RecommendationCreateWithoutRecommenderInsightInput], {nullable:true})
    @Type(() => RecommendationCreateWithoutRecommenderInsightInput)
    create?: Array<RecommendationCreateWithoutRecommenderInsightInput>;

    @Field(() => [RecommendationCreateOrConnectWithoutRecommenderInsightInput], {nullable:true})
    @Type(() => RecommendationCreateOrConnectWithoutRecommenderInsightInput)
    connectOrCreate?: Array<RecommendationCreateOrConnectWithoutRecommenderInsightInput>;

    @Field(() => [RecommendationUpsertWithWhereUniqueWithoutRecommenderInsightInput], {nullable:true})
    @Type(() => RecommendationUpsertWithWhereUniqueWithoutRecommenderInsightInput)
    upsert?: Array<RecommendationUpsertWithWhereUniqueWithoutRecommenderInsightInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    set?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    disconnect?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    delete?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    connect?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationUpdateWithWhereUniqueWithoutRecommenderInsightInput], {nullable:true})
    @Type(() => RecommendationUpdateWithWhereUniqueWithoutRecommenderInsightInput)
    update?: Array<RecommendationUpdateWithWhereUniqueWithoutRecommenderInsightInput>;

    @Field(() => [RecommendationUpdateManyWithWhereWithoutRecommenderInsightInput], {nullable:true})
    @Type(() => RecommendationUpdateManyWithWhereWithoutRecommenderInsightInput)
    updateMany?: Array<RecommendationUpdateManyWithWhereWithoutRecommenderInsightInput>;

    @Field(() => [RecommendationScalarWhereInput], {nullable:true})
    @Type(() => RecommendationScalarWhereInput)
    deleteMany?: Array<RecommendationScalarWhereInput>;
}
