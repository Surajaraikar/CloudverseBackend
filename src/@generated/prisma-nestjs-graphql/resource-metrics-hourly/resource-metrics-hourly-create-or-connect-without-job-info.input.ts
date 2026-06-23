import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyCreateWithoutJobInfoInput } from './resource-metrics-hourly-create-without-job-info.input';

@InputType()
export class ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput {

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => ResourceMetricsHourlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateWithoutJobInfoInput)
    create!: ResourceMetricsHourlyCreateWithoutJobInfoInput;
}
