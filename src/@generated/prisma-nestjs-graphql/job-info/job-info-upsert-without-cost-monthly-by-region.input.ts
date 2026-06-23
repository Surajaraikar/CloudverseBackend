import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostMonthlyByRegionInput } from './job-info-update-without-cost-monthly-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByRegionInput } from './job-info-create-without-cost-monthly-by-region.input';

@InputType()
export class JobInfoUpsertWithoutCostMonthlyByRegionInput {

    @Field(() => JobInfoUpdateWithoutCostMonthlyByRegionInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByRegionInput)
    update!: JobInfoUpdateWithoutCostMonthlyByRegionInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByRegionInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByRegionInput)
    create!: JobInfoCreateWithoutCostMonthlyByRegionInput;
}
