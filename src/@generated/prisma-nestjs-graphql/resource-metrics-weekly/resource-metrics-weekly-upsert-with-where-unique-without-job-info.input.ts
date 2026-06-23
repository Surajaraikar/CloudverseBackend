import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyUpdateWithoutJobInfoInput } from './resource-metrics-weekly-update-without-job-info.input';
import { ResourceMetricsWeeklyCreateWithoutJobInfoInput } from './resource-metrics-weekly-create-without-job-info.input';

@InputType()
export class ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    where!: ResourceMetricsWeeklyWhereUniqueInput;

    @Field(() => ResourceMetricsWeeklyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyUpdateWithoutJobInfoInput)
    update!: ResourceMetricsWeeklyUpdateWithoutJobInfoInput;

    @Field(() => ResourceMetricsWeeklyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateWithoutJobInfoInput)
    create!: ResourceMetricsWeeklyCreateWithoutJobInfoInput;
}
