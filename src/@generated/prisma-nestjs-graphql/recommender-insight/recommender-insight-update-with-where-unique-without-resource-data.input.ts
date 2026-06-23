import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightUpdateWithoutResourceDataInput } from './recommender-insight-update-without-resource-data.input';

@InputType()
export class RecommenderInsightUpdateWithWhereUniqueWithoutResourceDataInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateWithoutResourceDataInput)
    data!: RecommenderInsightUpdateWithoutResourceDataInput;
}
