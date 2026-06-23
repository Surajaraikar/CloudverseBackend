import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class StatisticDailyAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    value?: number;

    @Field(() => Float, {nullable:true})
    jobInfoId?: number;

    @Field(() => Float, {nullable:true})
    integrationId?: number;
}
