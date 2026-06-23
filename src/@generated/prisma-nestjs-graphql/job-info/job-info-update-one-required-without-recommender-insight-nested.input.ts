import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutRecommenderInsightInput } from './job-info-create-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutRecommenderInsightInput } from './job-info-create-or-connect-without-recommender-insight.input';
import { JobInfoUpsertWithoutRecommenderInsightInput } from './job-info-upsert-without-recommender-insight.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutRecommenderInsightInput } from './job-info-update-without-recommender-insight.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutRecommenderInsightNestedInput {

    @Field(() => JobInfoCreateWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutRecommenderInsightInput)
    create?: JobInfoCreateWithoutRecommenderInsightInput;

    @Field(() => JobInfoCreateOrConnectWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutRecommenderInsightInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutRecommenderInsightInput;

    @Field(() => JobInfoUpsertWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutRecommenderInsightInput)
    upsert?: JobInfoUpsertWithoutRecommenderInsightInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutRecommenderInsightInput)
    update?: JobInfoUpdateWithoutRecommenderInsightInput;
}
