import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { JobInfoCreateNestedOneWithoutResourceMetrics5mInput } from '../job-info/job-info-create-nested-one-without-resource-metrics-5-m.input';

@InputType()
export class ResourceMetrics5mCreateWithoutRegionInput {

    @Field(() => String, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    label?: string;

    @Field(() => PerformanceMetricsTypeEnum, {nullable:false})
    @Validator.IsEnum(PerformanceMetricsTypeEnum)
    type!: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    cloudId!: string;

    @Field(() => Date, {nullable:false})
    @Validator.IsDate()
    datetime!: Date | string;

    @Field(() => Float, {nullable:true})
    @Validator.IsNumber()
    avgValue?: number;

    @Field(() => Float, {nullable:true})
    @Validator.IsNumber()
    minValue?: number;

    @Field(() => Float, {nullable:true})
    @Validator.IsNumber()
    maxValue?: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    unit!: string;

    @HideField()
    isDeleted?: boolean;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @Field(() => JobInfoCreateNestedOneWithoutResourceMetrics5mInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutResourceMetrics5mInput;
}
