import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostWeeklyByRegionInput } from './job-info-update-without-cost-weekly-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByRegionInput } from './job-info-create-without-cost-weekly-by-region.input';

@InputType()
export class JobInfoUpsertWithoutCostWeeklyByRegionInput {

    @Field(() => JobInfoUpdateWithoutCostWeeklyByRegionInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByRegionInput)
    update!: JobInfoUpdateWithoutCostWeeklyByRegionInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByRegionInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByRegionInput)
    create!: JobInfoCreateWithoutCostWeeklyByRegionInput;
}
