import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingUpdateWithoutResourceMetricsMonthlyInput } from './region-mapping-update-without-resource-metrics-monthly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsMonthlyInput } from './region-mapping-create-without-resource-metrics-monthly.input';

@InputType()
export class RegionMappingUpsertWithoutResourceMetricsMonthlyInput {

    @Field(() => RegionMappingUpdateWithoutResourceMetricsMonthlyInput, {nullable:false})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsMonthlyInput)
    update!: RegionMappingUpdateWithoutResourceMetricsMonthlyInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput)
    create!: RegionMappingCreateWithoutResourceMetricsMonthlyInput;
}
