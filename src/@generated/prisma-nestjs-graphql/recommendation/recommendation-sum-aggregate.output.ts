import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class RecommendationSumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    resourceDataId?: number;

    @Field(() => Float, {nullable:true})
    potentialSaving?: number;

    @Field(() => Int, {nullable:true})
    durationInSecond?: number;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;
}
