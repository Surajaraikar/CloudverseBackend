import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateWithoutJobInfoInput } from './resource-metrics-daily-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-daily-create-or-connect-without-job-info.input';
import { ResourceMetricsDailyCreateManyJobInfoInputEnvelope } from './resource-metrics-daily-create-many-job-info-input-envelope.input';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';

@InputType()
export class ResourceMetricsDailyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [ResourceMetricsDailyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsDailyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsDailyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => ResourceMetricsDailyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsDailyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsDailyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsDailyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    connect?: Array<ResourceMetricsDailyWhereUniqueInput>;
}
