import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyUpdateWithoutRegionInput } from './resource-metrics-daily-update-without-region.input';

@InputType()
export class ResourceMetricsDailyUpdateWithWhereUniqueWithoutRegionInput {

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;

    @Field(() => ResourceMetricsDailyUpdateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsDailyUpdateWithoutRegionInput)
    data!: ResourceMetricsDailyUpdateWithoutRegionInput;
}
