import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostDailyByRegionUQ_CostDaily_JobId_RegionName_StartDateCompoundUniqueInput } from './cost-daily-by-region-uq-cost-daily-job-id-region-name-start-date-compound-unique.input';

@InputType()
export class CostDailyByRegionWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostDailyByRegionUQ_CostDaily_JobId_RegionName_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostDaily_JobId_RegionName_StartDate?: CostDailyByRegionUQ_CostDaily_JobId_RegionName_StartDateCompoundUniqueInput;
}
