import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateWithoutRegionInput } from './resource-metrics-weekly-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput } from './resource-metrics-weekly-create-or-connect-without-region.input';
import { ResourceMetricsWeeklyCreateManyRegionInputEnvelope } from './resource-metrics-weekly-create-many-region-input-envelope.input';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';

@InputType()
export class ResourceMetricsWeeklyUncheckedCreateNestedManyWithoutRegionInput {

    @Field(() => [ResourceMetricsWeeklyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsWeeklyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput>;

    @Field(() => ResourceMetricsWeeklyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsWeeklyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsWeeklyCreateManyRegionInputEnvelope;

    @Field(() => [ResourceMetricsWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    connect?: Array<ResourceMetricsWeeklyWhereUniqueInput>;
}
