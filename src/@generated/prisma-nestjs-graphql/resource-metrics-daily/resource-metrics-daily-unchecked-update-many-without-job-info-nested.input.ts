import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateWithoutJobInfoInput } from './resource-metrics-daily-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-daily-create-or-connect-without-job-info.input';
import { ResourceMetricsDailyUpsertWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-daily-upsert-with-where-unique-without-job-info.input';
import { ResourceMetricsDailyCreateManyJobInfoInputEnvelope } from './resource-metrics-daily-create-many-job-info-input-envelope.input';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { ResourceMetricsDailyUpdateWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-daily-update-with-where-unique-without-job-info.input';
import { ResourceMetricsDailyUpdateManyWithWhereWithoutJobInfoInput } from './resource-metrics-daily-update-many-with-where-without-job-info.input';
import { ResourceMetricsDailyScalarWhereInput } from './resource-metrics-daily-scalar-where.input';

@InputType()
export class ResourceMetricsDailyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [ResourceMetricsDailyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsDailyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsDailyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsDailyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<ResourceMetricsDailyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => ResourceMetricsDailyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsDailyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsDailyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsDailyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    set?: Array<ResourceMetricsDailyWhereUniqueInput>;

    @Field(() => [ResourceMetricsDailyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    disconnect?: Array<ResourceMetricsDailyWhereUniqueInput>;

    @Field(() => [ResourceMetricsDailyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    delete?: Array<ResourceMetricsDailyWhereUniqueInput>;

    @Field(() => [ResourceMetricsDailyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    connect?: Array<ResourceMetricsDailyWhereUniqueInput>;

    @Field(() => [ResourceMetricsDailyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsDailyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<ResourceMetricsDailyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsDailyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsDailyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<ResourceMetricsDailyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsDailyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsDailyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsDailyScalarWhereInput>;
}
