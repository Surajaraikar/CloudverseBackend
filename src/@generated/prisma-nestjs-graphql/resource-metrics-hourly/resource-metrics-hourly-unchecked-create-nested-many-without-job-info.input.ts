import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateWithoutJobInfoInput } from './resource-metrics-hourly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-hourly-create-or-connect-without-job-info.input';
import { ResourceMetricsHourlyCreateManyJobInfoInputEnvelope } from './resource-metrics-hourly-create-many-job-info-input-envelope.input';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';

@InputType()
export class ResourceMetricsHourlyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [ResourceMetricsHourlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsHourlyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => ResourceMetricsHourlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsHourlyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsHourlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    connect?: Array<ResourceMetricsHourlyWhereUniqueInput>;
}
