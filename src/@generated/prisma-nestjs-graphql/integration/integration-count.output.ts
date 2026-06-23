import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class IntegrationCount {

    @Field(() => Int, {nullable:false})
    jobInfo?: number;

    @Field(() => Int, {nullable:false})
    StatisticDaily?: number;
}
