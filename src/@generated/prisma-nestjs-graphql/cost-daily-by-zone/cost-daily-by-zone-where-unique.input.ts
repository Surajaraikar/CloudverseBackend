import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostDailyByZoneUQ_CostDaily_JobId_ZoneId_StartDateCompoundUniqueInput } from './cost-daily-by-zone-uq-cost-daily-job-id-zone-id-start-date-compound-unique.input';

@InputType()
export class CostDailyByZoneWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostDailyByZoneUQ_CostDaily_JobId_ZoneId_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostDaily_JobId_ZoneId_StartDate?: CostDailyByZoneUQ_CostDaily_JobId_ZoneId_StartDateCompoundUniqueInput;
}
