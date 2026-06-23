import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutResourceMetricsHourlyInput } from './job-info-update-without-resource-metrics-hourly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsHourlyInput } from './job-info-create-without-resource-metrics-hourly.input';

@InputType()
export class JobInfoUpsertWithoutResourceMetricsHourlyInput {

    @Field(() => JobInfoUpdateWithoutResourceMetricsHourlyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceMetricsHourlyInput)
    update!: JobInfoUpdateWithoutResourceMetricsHourlyInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsHourlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsHourlyInput)
    create!: JobInfoCreateWithoutResourceMetricsHourlyInput;
}
