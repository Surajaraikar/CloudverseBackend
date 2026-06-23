import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsHourlyInput } from './region-mapping-create-without-resource-metrics-hourly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput } from './region-mapping-create-or-connect-without-resource-metrics-hourly.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@InputType()
export class RegionMappingCreateNestedOneWithoutResourceMetricsHourlyInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsHourlyInput)
    create?: RegionMappingCreateWithoutResourceMetricsHourlyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;
}
