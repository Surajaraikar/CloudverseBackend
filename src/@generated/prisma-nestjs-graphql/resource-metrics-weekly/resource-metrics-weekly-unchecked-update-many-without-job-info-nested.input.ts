import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateWithoutJobInfoInput } from './resource-metrics-weekly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-weekly-create-or-connect-without-job-info.input';
import { ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-weekly-upsert-with-where-unique-without-job-info.input';
import { ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope } from './resource-metrics-weekly-create-many-job-info-input-envelope.input';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';
import { ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-weekly-update-with-where-unique-without-job-info.input';
import { ResourceMetricsWeeklyUpdateManyWithWhereWithoutJobInfoInput } from './resource-metrics-weekly-update-many-with-where-without-job-info.input';
import { ResourceMetricsWeeklyScalarWhereInput } from './resource-metrics-weekly-scalar-where.input';

@InputType()
export class ResourceMetricsWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [ResourceMetricsWeeklyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsWeeklyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    set?: Array<ResourceMetricsWeeklyWhereUniqueInput>;

    @Field(() => [ResourceMetricsWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    disconnect?: Array<ResourceMetricsWeeklyWhereUniqueInput>;

    @Field(() => [ResourceMetricsWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    delete?: Array<ResourceMetricsWeeklyWhereUniqueInput>;

    @Field(() => [ResourceMetricsWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    connect?: Array<ResourceMetricsWeeklyWhereUniqueInput>;

    @Field(() => [ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsWeeklyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<ResourceMetricsWeeklyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsWeeklyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsWeeklyScalarWhereInput>;
}
