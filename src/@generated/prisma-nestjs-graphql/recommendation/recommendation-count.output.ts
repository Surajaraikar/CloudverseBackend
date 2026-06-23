import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class RecommendationCount {

    @Field(() => Int, {nullable:false})
    recommenderInsight?: number;
}
