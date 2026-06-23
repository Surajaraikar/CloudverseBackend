import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateWithoutJobInfoInput } from './recommender-insight-create-without-job-info.input';

@InputType()
export class RecommenderInsightCreateOrConnectWithoutJobInfoInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => RecommenderInsightCreateWithoutJobInfoInput)
    create!: RecommenderInsightCreateWithoutJobInfoInput;
}
