import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyUpdateWithoutJobInfoInput } from './resource-metrics-hourly-update-without-job-info.input';

@InputType()
export class ResourceMetricsHourlyUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => ResourceMetricsHourlyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateWithoutJobInfoInput)
    data!: ResourceMetricsHourlyUpdateWithoutJobInfoInput;
}
