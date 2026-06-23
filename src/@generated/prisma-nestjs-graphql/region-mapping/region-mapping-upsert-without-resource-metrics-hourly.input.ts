import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingUpdateWithoutResourceMetricsHourlyInput } from './region-mapping-update-without-resource-metrics-hourly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsHourlyInput } from './region-mapping-create-without-resource-metrics-hourly.input';

@InputType()
export class RegionMappingUpsertWithoutResourceMetricsHourlyInput {

    @Field(() => RegionMappingUpdateWithoutResourceMetricsHourlyInput, {nullable:false})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsHourlyInput)
    update!: RegionMappingUpdateWithoutResourceMetricsHourlyInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsHourlyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsHourlyInput)
    create!: RegionMappingCreateWithoutResourceMetricsHourlyInput;
}
