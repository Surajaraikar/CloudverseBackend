import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { ResourceMetrics5mUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput } from './resource-metrics-5-m-uq-job-info-id-cloud-id-type-datetime-compound-unique.input';

@InputType()
export class ResourceMetrics5mWhereUniqueInput {

    @HideField()
    id?: number;

    @Field(() => ResourceMetrics5mUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput, {nullable:true})
    UQ_JobInfoId_CloudId_Type_Datetime?: ResourceMetrics5mUQ_JobInfoId_CloudId_Type_DatetimeCompoundUniqueInput;
}
