import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';

@InputType()
export class ResourceMetricsMonthlyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput {

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    cloudId!: string;

    @Field(() => PerformanceMetricsTypeEnum, {nullable:false})
    @Validator.IsEnum(PerformanceMetricsTypeEnum)
    type!: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => Date, {nullable:false})
    @Validator.IsDate()
    datetime!: Date | string;
}
