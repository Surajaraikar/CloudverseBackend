import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostDailyByRegionInput } from './job-info-update-without-cost-daily-by-region.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByRegionInput } from './job-info-create-without-cost-daily-by-region.input';

@InputType()
export class JobInfoUpsertWithoutCostDailyByRegionInput {

    @Field(() => JobInfoUpdateWithoutCostDailyByRegionInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostDailyByRegionInput)
    update!: JobInfoUpdateWithoutCostDailyByRegionInput;

    @Field(() => JobInfoCreateWithoutCostDailyByRegionInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByRegionInput)
    create!: JobInfoCreateWithoutCostDailyByRegionInput;
}
