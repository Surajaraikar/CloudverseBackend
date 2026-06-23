import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutResourceMetricsDailyInput } from './job-info-update-without-resource-metrics-daily.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsDailyInput } from './job-info-create-without-resource-metrics-daily.input';

@InputType()
export class JobInfoUpsertWithoutResourceMetricsDailyInput {

    @Field(() => JobInfoUpdateWithoutResourceMetricsDailyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceMetricsDailyInput)
    update!: JobInfoUpdateWithoutResourceMetricsDailyInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsDailyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsDailyInput)
    create!: JobInfoCreateWithoutResourceMetricsDailyInput;
}
