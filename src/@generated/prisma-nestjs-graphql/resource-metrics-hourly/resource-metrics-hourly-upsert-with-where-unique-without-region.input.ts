import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyUpdateWithoutRegionInput } from './resource-metrics-hourly-update-without-region.input';
import { ResourceMetricsHourlyCreateWithoutRegionInput } from './resource-metrics-hourly-create-without-region.input';

@InputType()
export class ResourceMetricsHourlyUpsertWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => ResourceMetricsHourlyUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateWithoutRegionInput)
    update!: ResourceMetricsHourlyUpdateWithoutRegionInput;

    @Field(() => ResourceMetricsHourlyCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateWithoutRegionInput)
    create!: ResourceMetricsHourlyCreateWithoutRegionInput;
}
