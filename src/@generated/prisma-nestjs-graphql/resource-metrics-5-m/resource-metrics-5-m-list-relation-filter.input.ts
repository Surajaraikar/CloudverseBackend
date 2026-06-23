import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mWhereInput } from './resource-metrics-5-m-where.input';

@InputType()
export class ResourceMetrics5mListRelationFilter {

    @Field(() => ResourceMetrics5mWhereInput, {nullable:true})
    every?: ResourceMetrics5mWhereInput;

    @Field(() => ResourceMetrics5mWhereInput, {nullable:true})
    some?: ResourceMetrics5mWhereInput;

    @Field(() => ResourceMetrics5mWhereInput, {nullable:true})
    none?: ResourceMetrics5mWhereInput;
}
