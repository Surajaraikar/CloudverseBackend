import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateWithoutRegionInput } from './resource-metrics-daily-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyCreateOrConnectWithoutRegionInput } from './resource-metrics-daily-create-or-connect-without-region.input';
import { ResourceMetricsDailyCreateManyRegionInputEnvelope } from './resource-metrics-daily-create-many-region-input-envelope.input';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';

@InputType()
export class ResourceMetricsDailyUncheckedCreateNestedManyWithoutRegionInput {

    @Field(() => [ResourceMetricsDailyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsDailyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsDailyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsDailyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsDailyCreateOrConnectWithoutRegionInput>;

    @Field(() => ResourceMetricsDailyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsDailyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsDailyCreateManyRegionInputEnvelope;

    @Field(() => [ResourceMetricsDailyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    connect?: Array<ResourceMetricsDailyWhereUniqueInput>;
}
