import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyCreateWithoutJobInfoInput } from './resource-metrics-weekly-create-without-job-info.input';

@InputType()
export class ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput {

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    where!: ResourceMetricsWeeklyWhereUniqueInput;

    @Field(() => ResourceMetricsWeeklyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateWithoutJobInfoInput)
    create!: ResourceMetricsWeeklyCreateWithoutJobInfoInput;
}
