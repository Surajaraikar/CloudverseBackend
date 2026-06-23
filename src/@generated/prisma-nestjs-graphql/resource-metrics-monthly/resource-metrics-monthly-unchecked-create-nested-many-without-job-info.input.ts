import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateWithoutJobInfoInput } from './resource-metrics-monthly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput } from './resource-metrics-monthly-create-or-connect-without-job-info.input';
import { ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope } from './resource-metrics-monthly-create-many-job-info-input-envelope.input';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';

@InputType()
export class ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [ResourceMetricsMonthlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateWithoutJobInfoInput)
    create?: Array<ResourceMetricsMonthlyCreateWithoutJobInfoInput>;

    @Field(() => [ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceMetricsMonthlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope)
    createMany?: ResourceMetricsMonthlyCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceMetricsMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    connect?: Array<ResourceMetricsMonthlyWhereUniqueInput>;
}
