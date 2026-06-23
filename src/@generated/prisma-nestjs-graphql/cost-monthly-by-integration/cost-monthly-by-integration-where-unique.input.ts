import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByIntegrationUQ_CostMonthly_JobId_IntegrationId_DateCompoundUniqueInput } from './cost-monthly-by-integration-uq-cost-monthly-job-id-integration-id-date-compound-unique.input';

@InputType()
export class CostMonthlyByIntegrationWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostMonthlyByIntegrationUQ_CostMonthly_JobId_IntegrationId_DateCompoundUniqueInput, {nullable:true})
    UQ_CostMonthly_JobId_IntegrationId_Date?: CostMonthlyByIntegrationUQ_CostMonthly_JobId_IntegrationId_DateCompoundUniqueInput;
}
