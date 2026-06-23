import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutRecommendationInput } from './job-info-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutRecommendationInput } from './job-info-create-or-connect-without-recommendation.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutRecommendationInput {

    @Field(() => JobInfoCreateWithoutRecommendationInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutRecommendationInput)
    create?: JobInfoCreateWithoutRecommendationInput;

    @Field(() => JobInfoCreateOrConnectWithoutRecommendationInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutRecommendationInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
