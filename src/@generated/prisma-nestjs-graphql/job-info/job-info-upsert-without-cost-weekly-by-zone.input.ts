import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostWeeklyByZoneInput } from './job-info-update-without-cost-weekly-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByZoneInput } from './job-info-create-without-cost-weekly-by-zone.input';

@InputType()
export class JobInfoUpsertWithoutCostWeeklyByZoneInput {

    @Field(() => JobInfoUpdateWithoutCostWeeklyByZoneInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByZoneInput)
    update!: JobInfoUpdateWithoutCostWeeklyByZoneInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByZoneInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByZoneInput)
    create!: JobInfoCreateWithoutCostWeeklyByZoneInput;
}
