import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostWeeklyUQ_CostWeekly_JobId_CloudId_StartDateCompoundUniqueInput } from './cost-weekly-uq-cost-weekly-job-id-cloud-id-start-date-compound-unique.input';

@InputType()
export class CostWeeklyWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostWeeklyUQ_CostWeekly_JobId_CloudId_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostWeekly_JobId_CloudId_StartDate?: CostWeeklyUQ_CostWeekly_JobId_CloudId_StartDateCompoundUniqueInput;
}
