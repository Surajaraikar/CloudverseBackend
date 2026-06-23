import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class StatisticDailySumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    value?: number;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;

    @Field(() => Int, {nullable:true})
    integrationId?: number;
}
