import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostDailyByResourceTypeUQ_CostDaily_JobId_ResourceTypeName_StartDateCompoundUniqueInput } from './cost-daily-by-resource-type-uq-cost-daily-job-id-resource-type-name-start-date-compound-unique.input';

@InputType()
export class CostDailyByResourceTypeWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostDailyByResourceTypeUQ_CostDaily_JobId_ResourceTypeName_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostDaily_JobId_ResourceTypeName_StartDate?: CostDailyByResourceTypeUQ_CostDaily_JobId_ResourceTypeName_StartDateCompoundUniqueInput;
}
