import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightUpdateWithoutResourceDataInput } from './recommender-insight-update-without-resource-data.input';
import { RecommenderInsightCreateWithoutResourceDataInput } from './recommender-insight-create-without-resource-data.input';

@InputType()
export class RecommenderInsightUpsertWithWhereUniqueWithoutResourceDataInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateWithoutResourceDataInput)
    update!: RecommenderInsightUpdateWithoutResourceDataInput;

    @Field(() => RecommenderInsightCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => RecommenderInsightCreateWithoutResourceDataInput)
    create!: RecommenderInsightCreateWithoutResourceDataInput;
}
