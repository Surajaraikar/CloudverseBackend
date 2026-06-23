import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostMonthlyByZoneInput } from './job-info-update-without-cost-monthly-by-zone.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByZoneInput } from './job-info-create-without-cost-monthly-by-zone.input';

@InputType()
export class JobInfoUpsertWithoutCostMonthlyByZoneInput {

    @Field(() => JobInfoUpdateWithoutCostMonthlyByZoneInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByZoneInput)
    update!: JobInfoUpdateWithoutCostMonthlyByZoneInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByZoneInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByZoneInput)
    create!: JobInfoCreateWithoutCostMonthlyByZoneInput;
}
