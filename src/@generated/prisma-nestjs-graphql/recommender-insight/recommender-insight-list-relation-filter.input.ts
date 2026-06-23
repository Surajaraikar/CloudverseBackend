import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightWhereInput } from './recommender-insight-where.input';

@InputType()
export class RecommenderInsightListRelationFilter {

    @Field(() => RecommenderInsightWhereInput, {nullable:true})
    every?: RecommenderInsightWhereInput;

    @Field(() => RecommenderInsightWhereInput, {nullable:true})
    some?: RecommenderInsightWhereInput;

    @Field(() => RecommenderInsightWhereInput, {nullable:true})
    none?: RecommenderInsightWhereInput;
}
