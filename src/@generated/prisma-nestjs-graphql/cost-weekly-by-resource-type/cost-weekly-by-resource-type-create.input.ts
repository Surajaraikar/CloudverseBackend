import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { JobInfoCreateNestedOneWithoutCostWeeklyByResourceTypeInput } from '../job-info/job-info-create-nested-one-without-cost-weekly-by-resource-type.input';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';

@InputType()
export class CostWeeklyByResourceTypeCreateInput {

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    resourceTypeName!: string;

    @Field(() => JobInfoCreateNestedOneWithoutCostWeeklyByResourceTypeInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutCostWeeklyByResourceTypeInput;

    @Field(() => Int, {nullable:false})
    @Validator.IsNumber()
    weekOfYear!: number;

    @Field(() => Int, {nullable:false})
    @Validator.IsNumber()
    year!: number;

    @Field(() => Date, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsDate()
    startDate!: Date | string;

    @Field(() => Date, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsDate()
    endDate!: Date | string;

    @Field(() => Float, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    amount!: number;

    @Field(() => Float, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    amountInUsd?: number;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    currencyUnit?: string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    updatedAt?: Date | string;
}
