import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { ResourceMetricsHourlyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput } from './resource-metrics-hourly-uq-job-info-id-cloud-id-type-datetime-compound-unique.input';

@InputType()
export class ResourceMetricsHourlyWhereUniqueInput {

    @HideField()
    id?: number;

    @Field(() => ResourceMetricsHourlyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput, {nullable:true})
    UQ_JobInfoId_CloudId_Type_Datetime?: ResourceMetricsHourlyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput;
}
