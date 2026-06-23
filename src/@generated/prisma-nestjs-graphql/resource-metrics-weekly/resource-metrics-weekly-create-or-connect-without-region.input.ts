import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyCreateWithoutRegionInput } from './resource-metrics-weekly-create-without-region.input';

@InputType()
export class ResourceMetricsWeeklyCreateOrConnectWithoutRegionInput {

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    where!: ResourceMetricsWeeklyWhereUniqueInput;

    @Field(() => ResourceMetricsWeeklyCreateWithoutRegionInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateWithoutRegionInput)
    create!: ResourceMetricsWeeklyCreateWithoutRegionInput;
}
