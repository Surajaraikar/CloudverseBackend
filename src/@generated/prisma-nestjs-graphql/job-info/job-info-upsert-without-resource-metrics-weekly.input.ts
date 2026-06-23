import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutResourceMetricsWeeklyInput } from './job-info-update-without-resource-metrics-weekly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsWeeklyInput } from './job-info-create-without-resource-metrics-weekly.input';

@InputType()
export class JobInfoUpsertWithoutResourceMetricsWeeklyInput {

    @Field(() => JobInfoUpdateWithoutResourceMetricsWeeklyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceMetricsWeeklyInput)
    update!: JobInfoUpdateWithoutResourceMetricsWeeklyInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsWeeklyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsWeeklyInput)
    create!: JobInfoCreateWithoutResourceMetricsWeeklyInput;
}
