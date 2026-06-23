import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsHourlyInput } from './region-mapping-create-without-resource-metrics-hourly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput } from './region-mapping-create-or-connect-without-resource-metrics-hourly.input';
import { RegionMappingUpsertWithoutResourceMetricsHourlyInput } from './region-mapping-upsert-without-resource-metrics-hourly.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { RegionMappingUpdateWithoutResourceMetricsHourlyInput } from './region-mapping-update-without-resource-metrics-hourly.input';

@InputType()
export class RegionMappingUpdateOneWithoutResourceMetricsHourlyNestedInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsHourlyInput)
    create?: RegionMappingCreateWithoutResourceMetricsHourlyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsHourlyInput;

    @Field(() => RegionMappingUpsertWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => RegionMappingUpsertWithoutResourceMetricsHourlyInput)
    upsert?: RegionMappingUpsertWithoutResourceMetricsHourlyInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingUpdateWithoutResourceMetricsHourlyInput, {nullable:true})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsHourlyInput)
    update?: RegionMappingUpdateWithoutResourceMetricsHourlyInput;
}
