import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByDepartmentUQ_CostMonthly_JobId_Department_DateCompoundUniqueInput } from './cost-monthly-by-department-uq-cost-monthly-job-id-department-date-compound-unique.input';

@InputType()
export class CostMonthlyByDepartmentWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostMonthlyByDepartmentUQ_CostMonthly_JobId_Department_DateCompoundUniqueInput, {nullable:true})
    UQ_CostMonthly_JobId_Department_Date?: CostMonthlyByDepartmentUQ_CostMonthly_JobId_Department_DateCompoundUniqueInput;
}
