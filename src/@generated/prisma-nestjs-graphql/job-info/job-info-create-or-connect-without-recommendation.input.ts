import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutRecommendationInput } from './job-info-create-without-recommendation.input';

@InputType()
export class JobInfoCreateOrConnectWithoutRecommendationInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutRecommendationInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutRecommendationInput)
    create!: JobInfoCreateWithoutRecommendationInput;
}
