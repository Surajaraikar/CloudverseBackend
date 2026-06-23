import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByDepartmentUQ_CostWeekly_JobId_Department_StartDateCompoundUniqueInput } from './cost-weekly-by-department-uq-cost-weekly-job-id-department-start-date-compound-unique.input';

@InputType()
export class CostWeeklyByDepartmentWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostWeeklyByDepartmentUQ_CostWeekly_JobId_Department_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostWeekly_JobId_Department_StartDate?: CostWeeklyByDepartmentUQ_CostWeekly_JobId_Department_StartDateCompoundUniqueInput;
}
