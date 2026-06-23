import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutRecommendationInput } from './job-info-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutRecommendationInput } from './job-info-create-or-connect-without-recommendation.input';
import { JobInfoUpsertWithoutRecommendationInput } from './job-info-upsert-without-recommendation.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutRecommendationInput } from './job-info-update-without-recommendation.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutRecommendationNestedInput {

    @Field(() => JobInfoCreateWithoutRecommendationInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutRecommendationInput)
    create?: JobInfoCreateWithoutRecommendationInput;

    @Field(() => JobInfoCreateOrConnectWithoutRecommendationInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutRecommendationInput;

    @Field(() => JobInfoUpsertWithoutRecommendationInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutRecommendationInput)
    upsert?: JobInfoUpsertWithoutRecommendationInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutRecommendationInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutRecommendationInput)
    update?: JobInfoUpdateWithoutRecommendationInput;
}
