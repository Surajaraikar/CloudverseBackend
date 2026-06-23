import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateWithoutJobInfoInput } from './recommendation-update-without-job-info.input';
import { RecommendationCreateWithoutJobInfoInput } from './recommendation-create-without-job-info.input';

@InputType()
export class RecommendationUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommendationUpdateWithoutJobInfoInput)
    update!: RecommendationUpdateWithoutJobInfoInput;

    @Field(() => RecommendationCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutJobInfoInput)
    create!: RecommendationCreateWithoutJobInfoInput;
}
