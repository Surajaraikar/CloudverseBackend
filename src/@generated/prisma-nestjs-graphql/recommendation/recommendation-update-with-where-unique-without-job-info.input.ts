import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateWithoutJobInfoInput } from './recommendation-update-without-job-info.input';

@InputType()
export class RecommendationUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommendationUpdateWithoutJobInfoInput)
    data!: RecommendationUpdateWithoutJobInfoInput;
}
