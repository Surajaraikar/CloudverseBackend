import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyUpdateWithoutRegionInput } from './resource-metrics-daily-update-without-region.input';
import { ResourceMetricsDailyCreateWithoutRegionInput } from './resource-metrics-daily-create-without-region.input';

@InputType()
export class ResourceMetricsDailyUpsertWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;

    @Field(() => ResourceMetricsDailyUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsDailyUpdateWithoutRegionInput)
    update!: ResourceMetricsDailyUpdateWithoutRegionInput;

    @Field(() => ResourceMetricsDailyCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsDailyCreateWithoutRegionInput)
    create!: ResourceMetricsDailyCreateWithoutRegionInput;
}
