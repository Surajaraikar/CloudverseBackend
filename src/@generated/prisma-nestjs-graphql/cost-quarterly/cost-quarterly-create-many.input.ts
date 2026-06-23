import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { Float } from '@nestjs/graphql';
import { CurrencyUnit } from '../prisma/currency-unit.enum';
import { HideField } from '@nestjs/graphql';

@InputType()
export class CostQuarterlyCreateManyInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    cloudId!: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => Int, {nullable:false})
    @Validator.IsNumber()
    quarterOfYear!: number;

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

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;
}
