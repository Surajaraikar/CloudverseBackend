import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByRegionUQ_CostWeekly_JobId_RegionName_StartDateCompoundUniqueInput } from './cost-weekly-by-region-uq-cost-weekly-job-id-region-name-start-date-compound-unique.input';

@InputType()
export class CostWeeklyByRegionWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostWeeklyByRegionUQ_CostWeekly_JobId_RegionName_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostWeekly_JobId_RegionName_StartDate?: CostWeeklyByRegionUQ_CostWeekly_JobId_RegionName_StartDateCompoundUniqueInput;
}
