import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { JobInfo } from '../job-info/job-info.model';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';

@ObjectType()
export class CostWeeklyByResourceType {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    resourceTypeName!: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => JobInfo, {nullable:false})
    jobInfo?: JobInfo;

    @Field(() => Int, {nullable:false})
    weekOfYear!: number;

    @Field(() => Int, {nullable:false})
    year!: number;

    @Field(() => Date, {nullable:false})
    startDate!: Date;

    @Field(() => Date, {nullable:false})
    endDate!: Date;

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
