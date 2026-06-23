import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateWithoutJobInfoInput } from './resource-metrics-5-m-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mCreateOrConnectWithoutJobInfoInput } from './resource-metrics-5-m-create-or-connect-without-job-info.input';
import { ResourceMetrics5mUpsertWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-5-m-upsert-with-where-unique-without-job-info.input';
import { ResourceMetrics5mCreateManyJobInfoInputEnvelope } from './resource-metrics-5-m-create-many-job-info-input-envelope.input';
import { ResourceMetrics5mWhereUniqueInput } from './resource-metrics-5-m-where-unique.input';
import { ResourceMetrics5mUpdateWithWhereUniqueWithoutJobInfoInput } from './resource-metrics-5-m-update-with-where-unique-without-job-info.input';
import { ResourceMetrics5mUpdateManyWithWhereWithoutJobInfoInput } from './resource-metrics-5-m-update-many-with-where-without-job-info.input';
import { ResourceMetrics5mScalarWhereInput } from './resource-metrics-5-m-scalar-where.input';

@InputType()
export class ResourceMetrics5mUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [ResourceMetrics5mCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateWithoutJobInfoInput)
    create?: Array<ResourceMetrics5mCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetrics5mCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetrics5mCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [ResourceMetrics5mUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetrics5mUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<ResourceMetrics5mUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => ResourceMetrics5mCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetrics5mCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetrics5mCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    set?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    disconnect?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    delete?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    connect?: Array<ResourceMetrics5mWhereUniqueInput>;

    @Field(() => [ResourceMetrics5mUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetrics5mUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<ResourceMetrics5mUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [ResourceMetrics5mUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetrics5mUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<ResourceMetrics5mUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [ResourceMetrics5mScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetrics5mScalarWhereInput)
    deleteMany?: Array<ResourceMetrics5mScalarWhereInput>;
}
