import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { JobInfoCreateNestedOneWithoutCostMonthlyByIntegrationInput } from '../job-info/job-info-create-nested-one-without-cost-monthly-by-integration.input';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';

@InputType()
export class CostMonthlyByIntegrationCreateInput {

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    integrationId!: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    integrationName!: string;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    provider!: string;

    @Field(() => JobInfoCreateNestedOneWithoutCostMonthlyByIntegrationInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutCostMonthlyByIntegrationInput;

    @Field(() => Date, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsDate()
    date!: Date | string;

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
