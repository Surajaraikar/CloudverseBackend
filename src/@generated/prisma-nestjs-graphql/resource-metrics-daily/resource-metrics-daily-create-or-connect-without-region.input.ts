import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyCreateWithoutRegionInput } from './resource-metrics-daily-create-without-region.input';

@InputType()
export class ResourceMetricsDailyCreateOrConnectWithoutRegionInput {

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;

    @Field(() => ResourceMetricsDailyCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsDailyCreateWithoutRegionInput)
    create!: ResourceMetricsDailyCreateWithoutRegionInput;
}
