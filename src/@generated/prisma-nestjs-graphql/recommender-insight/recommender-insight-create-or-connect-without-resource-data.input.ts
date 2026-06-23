import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateWithoutResourceDataInput } from './recommender-insight-create-without-resource-data.input';

@InputType()
export class RecommenderInsightCreateOrConnectWithoutResourceDataInput {

    @Field(() => RecommenderInsightWhereUniqueInput, {nullable:false})
    @Type(() => RecommenderInsightWhereUniqueInput)
    where!: RecommenderInsightWhereUniqueInput;

    @Field(() => RecommenderInsightCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => RecommenderInsightCreateWithoutResourceDataInput)
    create!: RecommenderInsightCreateWithoutResourceDataInput;
}
