import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyUpdateWithoutJobInfoInput } from './resource-metrics-hourly-update-without-job-info.input';
import { ResourceMetricsHourlyCreateWithoutJobInfoInput } from './resource-metrics-hourly-create-without-job-info.input';

@InputType()
export class ResourceMetricsHourlyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => ResourceMetricsHourlyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateWithoutJobInfoInput)
    update!: ResourceMetricsHourlyUpdateWithoutJobInfoInput;

    @Field(() => ResourceMetricsHourlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateWithoutJobInfoInput)
    create!: ResourceMetricsHourlyCreateWithoutJobInfoInput;
}
