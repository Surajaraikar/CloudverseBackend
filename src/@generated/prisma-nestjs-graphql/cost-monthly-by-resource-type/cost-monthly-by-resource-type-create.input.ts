import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { JobInfoCreateNestedOneWithoutCostMonthlyByResourceTypeInput } from '../job-info/job-info-create-nested-one-without-cost-monthly-by-resource-type.input';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';

@InputType()
export class CostMonthlyByResourceTypeCreateInput {

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    resourceTypeName!: string;

    @Field(() => JobInfoCreateNestedOneWithoutCostMonthlyByResourceTypeInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutCostMonthlyByResourceTypeInput;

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
