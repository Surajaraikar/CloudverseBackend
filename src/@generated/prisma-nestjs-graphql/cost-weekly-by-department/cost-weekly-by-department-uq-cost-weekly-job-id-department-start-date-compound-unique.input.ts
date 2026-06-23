import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';

@InputType()
export class CostWeeklyByDepartmentUQ_CostWeekly_JobId_Department_StartDateCompoundUniqueInput {

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    department!: string;

    @Field(() => Date, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsDate()
    startDate!: Date | string;
}
