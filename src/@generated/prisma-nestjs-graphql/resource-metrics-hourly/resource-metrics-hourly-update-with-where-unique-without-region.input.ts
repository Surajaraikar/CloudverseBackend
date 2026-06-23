import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyUpdateWithoutRegionInput } from './resource-metrics-hourly-update-without-region.input';

@InputType()
export class ResourceMetricsHourlyUpdateWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => ResourceMetricsHourlyUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateWithoutRegionInput)
    data!: ResourceMetricsHourlyUpdateWithoutRegionInput;
}
