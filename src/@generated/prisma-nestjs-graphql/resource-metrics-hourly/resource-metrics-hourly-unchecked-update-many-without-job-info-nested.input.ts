import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateWithoutJobInfoInput } from './resource-metrics-hourly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-hourly-create-or-connect-without-job-info.input';
import { ResourceMetricsHourlyUpsertWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-hourly-upsert-with-where-unique-without-job-info.input';
import { ResourceMetricsHourlyCreateManyJobInfoInputEnvelope } from './resource-metrics-hourly-create-many-job-info-input-envelope.input';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { ResourceMetricsHourlyUpdateWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-hourly-update-with-where-unique-without-job-info.input';
import { ResourceMetricsHourlyUpdateManyWithWhereWithoutJobInfoInput } from './resource-metrics-hourly-update-many-with-where-without-job-info.input';
import { ResourceMetricsHourlyScalarWhereInput } from './resource-metrics-hourly-scalar-where.input';

@InputType()
export class ResourceMetricsHourlyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [ResourceMetricsHourlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsHourlyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsHourlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsHourlyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<ResourceMetricsHourlyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => ResourceMetricsHourlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsHourlyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsHourlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    set?: Array<ResourceMetricsHourlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsHourlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    disconnect?: Array<ResourceMetricsHourlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsHourlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    delete?: Array<ResourceMetricsHourlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsHourlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    connect?: Array<ResourceMetricsHourlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsHourlyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<ResourceMetricsHourlyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsHourlyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<ResourceMetricsHourlyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsHourlyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsHourlyScalarWhereInput>;
}
