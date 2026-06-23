import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyCreateWithoutJobInfoInput } from './resource-metrics-monthly-create-without-job-info.input';

@InputType()
export class ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput {

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    where!: ResourceMetricsMonthlyWhereUniqueInput;

    @Field(() => ResourceMetricsMonthlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateWithoutJobInfoInput)
    create!: ResourceMetricsMonthlyCreateWithoutJobInfoInput;
}
