import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyCreateWithoutRegionInput } from './resource-metrics-hourly-create-without-region.input';

@InputType()
export class ResourceMetricsHourlyCreateOrConnectWithoutRegionInput {

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => ResourceMetricsHourlyCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateWithoutRegionInput)
    create!: ResourceMetricsHourlyCreateWithoutRegionInput;
}
