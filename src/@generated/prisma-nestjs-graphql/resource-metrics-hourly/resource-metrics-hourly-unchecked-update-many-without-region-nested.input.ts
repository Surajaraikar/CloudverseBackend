import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateWithoutRegionInput } from './resource-metrics-hourly-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyCreateOrConnectWithoutRegionInput } from './resource-metrics-hourly-create-or-connect-without-region.input';
import { ResourceMetricsHourlyUpsertWithWhereUniqueWithoutRegionInput } from './resource-metrics-hourly-upsert-with-where-unique-without-region.input';
import { ResourceMetricsHourlyCreateManyRegionInputEnvelope } from './resource-metrics-hourly-create-many-region-input-envelope.input';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { ResourceMetricsHourlyUpdateWithWhereUniqueWithoutRegionInput } from './resource-metrics-hourly-update-with-where-unique-without-region.input';
import { ResourceMetricsHourlyUpdateManyWithWhereWithoutRegionInput } from './resource-metrics-hourly-update-many-with-where-without-region.input';
import { ResourceMetricsHourlyScalarWhereInput } from './resource-metrics-hourly-scalar-where.input';

@InputType()
export class ResourceMetricsHourlyUncheckedUpdateManyWithoutRegionNestedInput {

    @Field(() => [ResourceMetricsHourlyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsHourlyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsHourlyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsHourlyCreateOrConnectWithoutRegionInput>;

    @Field(() => [ResourceMetricsHourlyUpsertWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyUpsertWithWhereUniqueWithoutRegionInput)
    upsert?: Array<ResourceMetricsHourlyUpsertWithWhereUniqueWithoutRegionInput>;

    @Field(() => ResourceMetricsHourlyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsHourlyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsHourlyCreateManyRegionInputEnvelope;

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

    @Field(() => [ResourceMetricsHourlyUpdateWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyUpdateWithWhereUniqueWithoutRegionInput)
    update?: Array<ResourceMetricsHourlyUpdateWithWhereUniqueWithoutRegionInput>;

    @Field(() => [ResourceMetricsHourlyUpdateManyWithWhereWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyUpdateManyWithWhereWithoutRegionInput)
    updateMany?: Array<ResourceMetricsHourlyUpdateManyWithWhereWithoutRegionInput>;

    @Field(() => [ResourceMetricsHourlyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsHourlyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsHourlyScalarWhereInput>;
}
