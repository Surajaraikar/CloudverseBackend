import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutRecommenderInsightInput } from './job-info-update-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutRecommenderInsightInput } from './job-info-create-without-recommender-insight.input';

@InputType()
export class JobInfoUpsertWithoutRecommenderInsightInput {

    @Field(() => JobInfoUpdateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutRecommenderInsightInput)
    update!: JobInfoUpdateWithoutRecommenderInsightInput;

    @Field(() => JobInfoCreateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutRecommenderInsightInput)
    create!: JobInfoCreateWithoutRecommenderInsightInput;
}
