import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class RecommenderInsightWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;
}
