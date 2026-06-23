import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByZoneUQ_CostMonthly_JobId_ZoneId_DateCompoundUniqueInput } from './cost-monthly-by-zone-uq-cost-monthly-job-id-zone-id-date-compound-unique.input';

@InputType()
export class CostMonthlyByZoneWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostMonthlyByZoneUQ_CostMonthly_JobId_ZoneId_DateCompoundUniqueInput, {nullable:true})
    UQ_CostMonthly_JobId_ZoneId_Date?: CostMonthlyByZoneUQ_CostMonthly_JobId_ZoneId_DateCompoundUniqueInput;
}
