import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { ResourceMetricsWeeklyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput } from './resource-metrics-weekly-uq-job-info-id-cloud-id-type-datetime-compound-unique.input';

@InputType()
export class ResourceMetricsWeeklyWhereUniqueInput {

    @HideField()
    id?: number;

    @Field(() => ResourceMetricsWeeklyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput, {nullable:true})
    UQ_JobInfoId_CloudId_Type_Datetime?: ResourceMetricsWeeklyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput;
}
