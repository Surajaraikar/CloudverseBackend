import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyUpdateWithoutJobInfoInput } from './resource-metrics-daily-update-without-job-info.input';
import { ResourceMetricsDailyCreateWithoutJobInfoInput } from './resource-metrics-daily-create-without-job-info.input';

@InputType()
export class ResourceMetricsDailyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;

    @Field(() => ResourceMetricsDailyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsDailyUpdateWithoutJobInfoInput)
    update!: ResourceMetricsDailyUpdateWithoutJobInfoInput;

    @Field(() => ResourceMetricsDailyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsDailyCreateWithoutJobInfoInput)
    create!: ResourceMetricsDailyCreateWithoutJobInfoInput;
}
