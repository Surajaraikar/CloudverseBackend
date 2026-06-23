import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateWithoutRegionInput } from './resource-metrics-monthly-create-without-region.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput } from './resource-metrics-monthly-create-or-connect-without-region.input';
import { ResourceMetricsMonthlyCreateManyRegionInputEnvelope } from './resource-metrics-monthly-create-many-region-input-envelope.input';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';

@InputType()
export class ResourceMetricsMonthlyUncheckedCreateNestedManyWithoutRegionInput {

    @Field(() => [ResourceMetricsMonthlyCreateWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateWithoutRegionInput)
    create?: Array<ResourceMetricsMonthlyCreateWithoutRegionInput>;

    @Field(() => [ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<ResourceMetricsMonthlyCreateOrConnectWithoutRegionInput>;

    @Field(() => ResourceMetricsMonthlyCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => ResourceMetricsMonthlyCreateManyRegionInputEnvelope)
    createMany?: ResourceMetricsMonthlyCreateManyRegionInputEnvelope;

    @Field(() => [ResourceMetricsMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    connect?: Array<ResourceMetricsMonthlyWhereUniqueInput>;
}
