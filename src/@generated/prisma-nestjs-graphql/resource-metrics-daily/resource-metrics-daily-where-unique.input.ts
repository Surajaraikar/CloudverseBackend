import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { ResourceMetricsDailyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput } from './resource-metrics-daily-uq-job-info-id-cloud-id-type-datetime-compound-unique.input';

@InputType()
export class ResourceMetricsDailyWhereUniqueInput {

    @HideField()
    id?: number;

    @Field(() => ResourceMetricsDailyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput, {nullable:true})
    UQ_JobInfoId_CloudId_Type_Datetime?: ResourceMetricsDailyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput;
}
