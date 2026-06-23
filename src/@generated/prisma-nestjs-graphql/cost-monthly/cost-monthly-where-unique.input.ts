import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostMonthlyUQ_CostMonthly_JobId_CloudId_DateCompoundUniqueInput } from './cost-monthly-uq-cost-monthly-job-id-cloud-id-date-compound-unique.input';

@InputType()
export class CostMonthlyWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostMonthlyUQ_CostMonthly_JobId_CloudId_DateCompoundUniqueInput, {nullable:true})
    UQ_CostMonthly_JobId_CloudId_Date?: CostMonthlyUQ_CostMonthly_JobId_CloudId_DateCompoundUniqueInput;
}
