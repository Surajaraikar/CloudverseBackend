import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateWithoutJobInfoInput } from './resource-metrics-weekly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-weekly-create-or-connect-without-job-info.input';
import { ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope } from './resource-metrics-weekly-create-many-job-info-input-envelope.input';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';

@InputType()
export class ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [ResourceMetricsWeeklyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsWeeklyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsWeeklyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsWeeklyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    connect?: Array<ResourceMetricsWeeklyWhereUniqueInput>;
}
