import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingUpdateWithoutResourceMetricsWeeklyInput } from './region-mapping-update-without-resource-metrics-weekly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsWeeklyInput } from './region-mapping-create-without-resource-metrics-weekly.input';

@InputType()
export class RegionMappingUpsertWithoutResourceMetricsWeeklyInput {

    @Field(() => RegionMappingUpdateWithoutResourceMetricsWeeklyInput, {nullable:false})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsWeeklyInput)
    update!: RegionMappingUpdateWithoutResourceMetricsWeeklyInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput)
    create!: RegionMappingCreateWithoutResourceMetricsWeeklyInput;
}
