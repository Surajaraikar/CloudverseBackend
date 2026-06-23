import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { JobInfo } from '../job-info/job-info.model';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';

@ObjectType()
export class CostMonthlyByIntegration {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    integrationId!: number;

    @Field(() => String, {nullable:false})
    integrationName!: string;

    @Field(() => String, {nullable:false})
    provider!: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => JobInfo, {nullable:false})
    jobInfo?: JobInfo;

    @Field(() => Date, {nullable:false})
    date!: Date;

    @Field(() => Float, {nullable:false})
    amount!: number;

    @Field(() => Float, {nullable:true})
    amountInUsd!: number | null;

    @Field(() => String, {nullable:true})
    currencyUnit!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;
}
