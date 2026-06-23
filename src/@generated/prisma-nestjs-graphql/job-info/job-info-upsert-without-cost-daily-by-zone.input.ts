import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostDailyByZoneInput } from './job-info-update-without-cost-daily-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByZoneInput } from './job-info-create-without-cost-daily-by-zone.input';

@InputType()
export class JobInfoUpsertWithoutCostDailyByZoneInput {

    @Field(() => JobInfoUpdateWithoutCostDailyByZoneInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostDailyByZoneInput)
    update!: JobInfoUpdateWithoutCostDailyByZoneInput;

    @Field(() => JobInfoCreateWithoutCostDailyByZoneInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByZoneInput)
    create!: JobInfoCreateWithoutCostDailyByZoneInput;
}
