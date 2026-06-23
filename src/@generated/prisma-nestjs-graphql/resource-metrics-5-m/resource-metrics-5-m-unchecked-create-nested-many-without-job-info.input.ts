import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateWithoutJobInfoInput } from './resource-metrics-5-m-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mCreateOrConnectWithoutJobInfoInput } from './resource-metrics-5-m-create-or-connect-without-job-info.input';
import { ResourceMetrics5mCreateManyJobInfoInputEnvelope } from './resource-metrics-5-m-create-many-job-info-input-envelope.input';
import { ResourceMetrics5mWhereUniqueInput } from './resource-metrics-5-m-where-unique.input';

@InputType()
export class ResourceMetrics5mUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [ResourceMetrics5mCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateWithoutJobInfoInput)
    create?: Array<ResourceMetrics5mCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetrics5mCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetrics5mCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetrics5mCreateOrConnectWithoutJobInfoInput>;

    @Field(() => ResourceMetrics5mCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetrics5mCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetrics5mCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetrics5mWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetrics5mWhereUniqueInput)
    connect?: Array<ResourceMetrics5mWhereUniqueInput>;
}
