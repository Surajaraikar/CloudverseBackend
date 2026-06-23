import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightUpdateWithoutJobInfoInput } from './recommender-insight-update-without-job-info.input';

@InputType()
export class RecommenderInsightUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateWithoutJobInfoInput)
    data!: RecommenderInsightUpdateWithoutJobInfoInput;
}
