import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutResourceMetricsMonthlyInput } from './job-info-update-without-resource-metrics-monthly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetricsMonthlyInput } from './job-info-create-without-resource-metrics-monthly.input';

@InputType()
export class JobInfoUpsertWithoutResourceMetricsMonthlyInput {

    @Field(() => JobInfoUpdateWithoutResourceMetricsMonthlyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceMetricsMonthlyInput)
    update!: JobInfoUpdateWithoutResourceMetricsMonthlyInput;

    @Field(() => JobInfoCreateWithoutResourceMetricsMonthlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetricsMonthlyInput)
    create!: JobInfoCreateWithoutResourceMetricsMonthlyInput;
}
