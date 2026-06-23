import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingUpdateWithoutResourceMetricsDailyInput } from './region-mapping-update-without-resource-metrics-daily.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsDailyInput } from './region-mapping-create-without-resource-metrics-daily.input';

@InputType()
export class RegionMappingUpsertWithoutResourceMetricsDailyInput {

    @Field(() => RegionMappingUpdateWithoutResourceMetricsDailyInput, {nullable:false})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsDailyInput)
    update!: RegionMappingUpdateWithoutResourceMetricsDailyInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsDailyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsDailyInput)
    create!: RegionMappingCreateWithoutResourceMetricsDailyInput;
}
