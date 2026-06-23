import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeUQ_CostMonthly_JobId_ResourceTypeName_DateCompoundUniqueInput } from './cost-monthly-by-resource-type-uq-cost-monthly-job-id-resource-type-name-date-compound-unique.input';

@InputType()
export class CostMonthlyByResourceTypeWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostMonthlyByResourceTypeUQ_CostMonthly_JobId_ResourceTypeName_DateCompoundUniqueInput, {nullable:true})
    UQ_CostMonthly_JobId_ResourceTypeName_Date?: CostMonthlyByResourceTypeUQ_CostMonthly_JobId_ResourceTypeName_DateCompoundUniqueInput;
}
