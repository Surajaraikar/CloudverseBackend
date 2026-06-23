import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { RegionMappingCreateNestedOneWithoutResourceMetricsWeeklyInput } from '../region-mapping/region-mapping-create-nested-one-without-resource-metrics-weekly.input';
import { JobInfoCreateNestedOneWithoutResourceMetricsWeeklyInput } from '../job-info/job-info-create-nested-one-without-resource-metrics-weekly.input';

@InputType()
export class ResourceMetricsWeeklyCreateInput {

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

    @Field(() => Float, {nullable:true})
    @Validator.IsNotEmpty()
    totalValue?: number;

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

    @Field(() => RegionMappingCreateNestedOneWithoutResourceMetricsWeeklyInput, {nullable:true})
    region?: RegionMappingCreateNestedOneWithoutResourceMetricsWeeklyInput;

    @Field(() => JobInfoCreateNestedOneWithoutResourceMetricsWeeklyInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutResourceMetricsWeeklyInput;
}
