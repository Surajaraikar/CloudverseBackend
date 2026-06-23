import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsHourlyInput } from './region-mapping-create-without-resource-metrics-hourly.input';

@InputType()
export class RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsHourlyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsHourlyInput)
    create!: RegionMappingCreateWithoutResourceMetricsHourlyInput;
}
