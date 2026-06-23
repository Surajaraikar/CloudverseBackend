import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateWithoutRegionInput } from './resource-metrics-weekly-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput } from './resource-metrics-weekly-create-or-connect-without-region.input';
import { ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutRegionInput } from './resource-metrics-weekly-upsert-with-where-unique-without-region.input';
import { ResourceMetricsWeeklyCreateManyRegionInputEnvelope } from './resource-metrics-weekly-create-many-region-input-envelope.input';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';
import { ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutRegionInput } from './resource-metrics-weekly-update-with-where-unique-without-region.input';
import { ResourceMetricsWeeklyUpdateManyWithWhereWithoutRegionInput } from './resource-metrics-weekly-update-many-with-where-without-region.input';
import { ResourceMetricsWeeklyScalarWhereInput } from './resource-metrics-weekly-scalar-where.input';

@InputType()
export class ResourceMetricsWeeklyUncheckedUpdateManyWithoutRegionNestedInput {

    @Field(() => [ResourceMetricsWeeklyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsWeeklyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput>;

    @Field(() => [ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutRegionInput)
    upsert?: Array<ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutRegionInput>;

    @Field(() => ResourceMetricsWeeklyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsWeeklyCreateManyRegionInputEnvelope;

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

    @Field(() => [ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutRegionInput)
    update?: Array<ResourceMetricsWeeklyUpdateWithWhereUniqueWithoutRegionInput>;

    @Field(() => [ResourceMetricsWeeklyUpdateManyWithWhereWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyUpdateManyWithWhereWithoutRegionInput)
    updateMany?: Array<ResourceMetricsWeeklyUpdateManyWithWhereWithoutRegionInput>;

    @Field(() => [ResourceMetricsWeeklyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsWeeklyScalarWhereInput>;
}
