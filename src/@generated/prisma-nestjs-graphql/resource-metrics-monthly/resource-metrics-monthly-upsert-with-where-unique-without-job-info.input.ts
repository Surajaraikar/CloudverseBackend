import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyUpdateWithoutJobInfoInput } from './resource-metrics-monthly-update-without-job-info.input';
import { ResourceMetricsMonthlyCreateWithoutJobInfoInput } from './resource-metrics-monthly-create-without-job-info.input';

@InputType()
export class ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    where!: ResourceMetricsMonthlyWhereUniqueInput;

    @Field(() => ResourceMetricsMonthlyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyUpdateWithoutJobInfoInput)
    update!: ResourceMetricsMonthlyUpdateWithoutJobInfoInput;

    @Field(() => ResourceMetricsMonthlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateWithoutJobInfoInput)
    create!: ResourceMetricsMonthlyCreateWithoutJobInfoInput;
}
