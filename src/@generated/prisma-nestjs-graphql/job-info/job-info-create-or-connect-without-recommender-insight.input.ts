import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutRecommenderInsightInput } from './job-info-create-without-recommender-insight.input';

@InputType()
export class JobInfoCreateOrConnectWithoutRecommenderInsightInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutRecommenderInsightInput)
    create!: JobInfoCreateWithoutRecommenderInsightInput;
}
