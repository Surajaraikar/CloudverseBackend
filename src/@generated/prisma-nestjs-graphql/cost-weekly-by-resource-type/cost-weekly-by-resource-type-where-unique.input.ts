import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeUQ_CostWeekly_JobId_ResourceTypeName_StartDateCompoundUniqueInput } from './cost-weekly-by-resource-type-uq-cost-weekly-job-id-resource-type-name-start-date-compound-unique.input';

@InputType()
export class CostWeeklyByResourceTypeWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostWeeklyByResourceTypeUQ_CostWeekly_JobId_ResourceTypeName_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostWeekly_JobId_ResourceTypeName_StartDate?: CostWeeklyByResourceTypeUQ_CostWeekly_JobId_ResourceTypeName_StartDateCompoundUniqueInput;
}
