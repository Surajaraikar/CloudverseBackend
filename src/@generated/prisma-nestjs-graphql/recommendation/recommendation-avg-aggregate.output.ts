import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class RecommendationAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    resourceDataId?: number;

    @Field(() => Float, {nullable:true})
    potentialSaving?: number;

    @Field(() => Float, {nullable:true})
    durationInSecond?: number;

    @Field(() => Float, {nullable:true})
    jobInfoId?: number;
}
