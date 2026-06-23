import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { ResourceMetricsMonthlyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput } from './resource-metrics-monthly-uq-job-info-id-cloud-id-type-datetime-compound-unique.input';

@InputType()
export class ResourceMetricsMonthlyWhereUniqueInput {

    @HideField()
    id?: number;

    @Field(() => ResourceMetricsMonthlyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput, {nullable:true})
    UQ_JobInfoId_CloudId_Type_Datetime?: ResourceMetricsMonthlyUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput;
}
