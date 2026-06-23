import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';

@InputType()
export class CostMonthlyByResourceTypeUQ_CostMonthly_JobId_ResourceTypeName_DateCompoundUniqueInput {

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    resourceTypeName!: string;

    @Field(() => Date, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsDate()
    date!: Date | string;
}
