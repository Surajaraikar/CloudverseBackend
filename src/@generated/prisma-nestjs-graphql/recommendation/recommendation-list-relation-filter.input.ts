import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereInput } from './recommendation-where.input';

@InputType()
export class RecommendationListRelationFilter {

    @Field(() => RecommendationWhereInput, {nullable:true})
    every?: RecommendationWhereInput;

    @Field(() => RecommendationWhereInput, {nullable:true})
    some?: RecommendationWhereInput;

    @Field(() => RecommendationWhereInput, {nullable:true})
    none?: RecommendationWhereInput;
}
