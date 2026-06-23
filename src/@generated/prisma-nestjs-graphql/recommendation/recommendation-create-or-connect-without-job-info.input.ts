import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationCreateWithoutJobInfoInput } from './recommendation-create-without-job-info.input';

@InputType()
export class RecommendationCreateOrConnectWithoutJobInfoInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutJobInfoInput)
    create!: RecommendationCreateWithoutJobInfoInput;
}
