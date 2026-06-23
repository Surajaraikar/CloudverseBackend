import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateWithoutRegionInput } from './resource-metrics-hourly-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyCreateOrConnectWithoutRegionInput } from './resource-metrics-hourly-create-or-connect-without-region.input';
import { ResourceMetricsHourlyCreateManyRegionInputEnvelope } from './resource-metrics-hourly-create-many-region-input-envelope.input';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';

@InputType()
export class ResourceMetricsHourlyUncheckedCreateNestedManyWithoutRegionInput {

    @Field(() => [ResourceMetricsHourlyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsHourlyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsHourlyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsHourlyCreateOrConnectWithoutRegionInput>;

    @Field(() => ResourceMetricsHourlyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsHourlyCreateManyRegionInputEnvelope;

    @Field(() => [ResourceMetricsHourlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    connect?: Array<ResourceMetricsHourlyWhereUniqueInput>;
}
