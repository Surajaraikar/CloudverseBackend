import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateWithoutRegionInput } from './resource-metrics-monthly-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput } from './resource-metrics-monthly-create-or-connect-without-region.input';
import { ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutRegionInput } from './resource-metrics-monthly-upsert-with-where-unique-without-region.input';
import { ResourceMetricsMonthlyCreateManyRegionInputEnvelope } from './resource-metrics-monthly-create-many-region-input-envelope.input';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutRegionInput } from './resource-metrics-monthly-update-with-where-unique-without-region.input';
import { ResourceMetricsMonthlyUpdateManyWithWhereWithoutRegionInput } from './resource-metrics-monthly-update-many-with-where-without-region.input';
import { ResourceMetricsMonthlyScalarWhereInput } from './resource-metrics-monthly-scalar-where.input';

@InputType()
export class ResourceMetricsMonthlyUncheckedUpdateManyWithoutRegionNestedInput {

    @Field(() => [ResourceMetricsMonthlyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsMonthlyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput>;

    @Field(() => [ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutRegionInput)
    upsert?: Array<ResourceMetricsMonthlyUpsertWithWhereUniqueWithoutRegionInput>;

    @Field(() => ResourceMetricsMonthlyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsMonthlyCreateManyRegionInputEnvelope;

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

    @Field(() => [ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutRegionInput)
    update?: Array<ResourceMetricsMonthlyUpdateWithWhereUniqueWithoutRegionInput>;

    @Field(() => [ResourceMetricsMonthlyUpdateManyWithWhereWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyUpdateManyWithWhereWithoutRegionInput)
    updateMany?: Array<ResourceMetricsMonthlyUpdateManyWithWhereWithoutRegionInput>;

    @Field(() => [ResourceMetricsMonthlyScalarWhereInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyScalarWhereInput)
    deleteMany?: Array<ResourceMetricsMonthlyScalarWhereInput>;
}
