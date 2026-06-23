import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class ResourceDataCount {

    @Field(() => Int, {nullable:false})
    tagMapping?: number;

    @Field(() => Int, {nullable:false})
    productMapping?: number;

    @Field(() => Int, {nullable:false})
    recommendation?: number;

    @Field(() => Int, {nullable:false})
    recommenderInsight?: number;
}
