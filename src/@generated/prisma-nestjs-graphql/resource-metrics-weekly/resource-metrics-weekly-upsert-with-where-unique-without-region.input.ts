import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyUpdateWithoutRegionInput } from './resource-metrics-weekly-update-without-region.input';
import { ResourceMetricsWeeklyCreateWithoutRegionInput } from './resource-metrics-weekly-create-without-region.input';

@InputType()
export class ResourceMetricsWeeklyUpsertWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    where!: ResourceMetricsWeeklyWhereUniqueInput;

    @Field(() => ResourceMetricsWeeklyUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyUpdateWithoutRegionInput)
    update!: ResourceMetricsWeeklyUpdateWithoutRegionInput;

    @Field(() => ResourceMetricsWeeklyCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateWithoutRegionInput)
    create!: ResourceMetricsWeeklyCreateWithoutRegionInput;
}
