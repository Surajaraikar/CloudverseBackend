import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CostQuarterlyUQ_CostQuarterly_JobId_CloudId_StartDateCompoundUniqueInput } from './cost-quarterly-uq-cost-quarterly-job-id-cloud-id-start-date-compound-unique.input';

@InputType()
export class CostQuarterlyWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => CostQuarterlyUQ_CostQuarterly_JobId_CloudId_StartDateCompoundUniqueInput, {nullable:true})
    UQ_CostQuarterly_JobId_CloudId_StartDate?: CostQuarterlyUQ_CostQuarterly_JobId_CloudId_StartDateCompoundUniqueInput;
}
