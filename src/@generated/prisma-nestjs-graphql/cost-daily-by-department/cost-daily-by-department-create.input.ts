import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateNestedOneWithoutCostDailyByDepartmentInput } from '../job-info/job-info-create-nested-one-without-cost-daily-by-department.input';
import * as Validator from 'class-validator';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';

@InputType()
export class CostDailyByDepartmentCreateInput {

    @Field(() => JobInfoCreateNestedOneWithoutCostDailyByDepartmentInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutCostDailyByDepartmentInput;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    department!: string;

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
