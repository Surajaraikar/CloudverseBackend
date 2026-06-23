import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutRecommendationInput } from './job-info-update-without-recommendation.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutRecommendationInput } from './job-info-create-without-recommendation.input';

@InputType()
export class JobInfoUpsertWithoutRecommendationInput {

    @Field(() => JobInfoUpdateWithoutRecommendationInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutRecommendationInput)
    update!: JobInfoUpdateWithoutRecommendationInput;

    @Field(() => JobInfoCreateWithoutRecommendationInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutRecommendationInput)
    create!: JobInfoCreateWithoutRecommendationInput;
}
