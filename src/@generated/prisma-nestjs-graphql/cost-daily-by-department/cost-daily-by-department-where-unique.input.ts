import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostDailyByDepartmentUQ_CostDaily_JobId_Department_StartDateCompoundUniqueInput } from './cost-daily-by-department-uq-cost-daily-job-id-department-start-date-compound-unique.input';

@InputType()
export class CostDailyByDepartmentWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostDailyByDepartmentUQ_CostDaily_JobId_Department_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostDaily_JobId_Department_StartDate?: CostDailyByDepartmentUQ_CostDaily_JobId_Department_StartDateCompoundUniqueInput;
}
