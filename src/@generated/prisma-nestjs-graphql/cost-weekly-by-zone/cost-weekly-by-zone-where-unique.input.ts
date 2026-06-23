import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByZoneUQ_CostWeekly_JobId_ZoneId_StartDateCompoundUniqueInput } from './cost-weekly-by-zone-uq-cost-weekly-job-id-zone-id-start-date-compound-unique.input';

@InputType()
export class CostWeeklyByZoneWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostWeeklyByZoneUQ_CostWeekly_JobId_ZoneId_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostWeekly_JobId_ZoneId_StartDate?: CostWeeklyByZoneUQ_CostWeekly_JobId_ZoneId_StartDateCompoundUniqueInput;
}
