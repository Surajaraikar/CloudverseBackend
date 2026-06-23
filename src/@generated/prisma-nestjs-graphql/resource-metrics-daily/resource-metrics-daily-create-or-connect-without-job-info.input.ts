import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyCreateWithoutJobInfoInput } from './resource-metrics-daily-create-without-job-info.input';

@InputType()
export class ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput {

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;

    @Field(() => ResourceMetricsDailyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsDailyCreateWithoutJobInfoInput)
    create!: ResourceMetricsDailyCreateWithoutJobInfoInput;
}
