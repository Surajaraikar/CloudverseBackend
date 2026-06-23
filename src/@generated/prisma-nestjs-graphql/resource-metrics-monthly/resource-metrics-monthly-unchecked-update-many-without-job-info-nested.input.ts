import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateWithoutJobInfoInput } from './resource-metrics-monthly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-monthly-create-or-connect-without-job-info.input';
import { ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-monthly-upsert-with-where-unique-without-job-info.input';
import { ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope } from './resource-metrics-monthly-create-many-job-info-input-envelope.input';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-monthly-update-with-where-unique-without-job-info.input';
import { ResourceMetricsMonthlyUpdateManyWithWhereWithoutJobInfoInput } from './resource-metrics-monthly-update-many-with-where-without-job-info.input';
import { ResourceMetricsMonthlyScalarWhereInput } from './resource-metrics-monthly-scalar-where.input';

@InputType()
export class ResourceMetricsMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [ResourceMetricsMonthlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsMonthlyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    set?: Array<ResourceMetricsMonthlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    disconnect?: Array<ResourceMetricsMonthlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    delete?: Array<ResourceMetricsMonthlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    connect?: Array<ResourceMetricsMonthlyWhereUniqueInput>;

    @Field(() => [ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsMonthlyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<ResourceMetricsMonthlyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsMonthlyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsMonthlyScalarWhereInput>;
}
