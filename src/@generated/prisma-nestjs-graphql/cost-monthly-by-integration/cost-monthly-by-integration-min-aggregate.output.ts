import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';

@ObjectType()
export class CostMonthlyByIntegrationMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    integrationId?: number;

    @Field(() => String, {nullable:true})
    integrationName?: string;

    @Field(() => String, {nullable:true})
    provider?: string;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;

    @Field(() => Date, {nullable:true})
    date?: Date | string;

    @Field(() => Float, {nullable:true})
    amount?: number;

    @Field(() => Float, {nullable:true})
    amountInUsd?: number;

    @Field(() => String, {nullable:true})
    currencyUnit?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
