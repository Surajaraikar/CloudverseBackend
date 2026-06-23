import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByRegionUQ_CostMonthly_JobId_RegionName_DateCompoundUniqueInput } from './cost-monthly-by-region-uq-cost-monthly-job-id-region-name-date-compound-unique.input';

@InputType()
export class CostMonthlyByRegionWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostMonthlyByRegionUQ_CostMonthly_JobId_RegionName_DateCompoundUniqueInput, {nullable:true})
    UQ_CostMonthly_JobId_RegionName_Date?: CostMonthlyByRegionUQ_CostMonthly_JobId_RegionName_DateCompoundUniqueInput;
}
