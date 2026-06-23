import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightUpdateWithoutJobInfoInput } from './recommender-insight-update-without-job-info.input';
import { RecommenderInsightCreateWithoutJobInfoInput } from './recommender-insight-create-without-job-info.input';

@InputType()
export class RecommenderInsightUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateWithoutJobInfoInput)
    update!: RecommenderInsightUpdateWithoutJobInfoInput;

    @Field(() => RecommenderInsightCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommenderInsightCreateWithoutJobInfoInput)
    create!: RecommenderInsightCreateWithoutJobInfoInput;
}
