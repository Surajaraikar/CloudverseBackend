import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateWithoutRegionInput } from './resource-metrics-daily-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyCreateOrConnectWithoutRegionInput } from './resource-metrics-daily-create-or-connect-without-region.input';
import { ResourceMetricsDailyUpsertWithWhereUniqueWithoutRegionInput } from './resource-metrics-daily-upsert-with-where-unique-without-region.input';
import { ResourceMetricsDailyCreateManyRegionInputEnvelope } from './resource-metrics-daily-create-many-region-input-envelope.input';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { ResourceMetricsDailyUpdateWithWhereUniqueWithoutRegionInput } from './resource-metrics-daily-update-with-where-unique-without-region.input';
import { ResourceMetricsDailyUpdateManyWithWhereWithoutRegionInput } from './resource-metrics-daily-update-many-with-where-without-region.input';
import { ResourceMetricsDailyScalarWhereInput } from './resource-metrics-daily-scalar-where.input';

@InputType()
export class ResourceMetricsDailyUncheckedUpdateManyWithoutRegionNestedInput {

    @Field(() => [ResourceMetricsDailyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsDailyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsDailyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsDailyCreateOrConnectWithoutRegionInput>;

    @Field(() => [ResourceMetricsDailyUpsertWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsDailyUpsertWithWhereUniqueWithoutRegionInput)
    upsert?: Array<ResourceMetricsDailyUpsertWithWhereUniqueWithoutRegionInput>;

    @Field(() => ResourceMetricsDailyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsDailyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsDailyCreateManyRegionInputEnvelope;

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

    @Field(() => [ResourceMetricsDailyUpdateWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsDailyUpdateWithWhereUniqueWithoutRegionInput)
    update?: Array<ResourceMetricsDailyUpdateWithWhereUniqueWithoutRegionInput>;

    @Field(() => [ResourceMetricsDailyUpdateManyWithWhereWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsDailyUpdateManyWithWhereWithoutRegionInput)
    updateMany?: Array<ResourceMetricsDailyUpdateManyWithWhereWithoutRegionInput>;

    @Field(() => [ResourceMetricsDailyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsDailyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsDailyScalarWhereInput>;
}
