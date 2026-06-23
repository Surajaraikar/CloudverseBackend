import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsWeeklyInput } from './region-mapping-create-without-resource-metrics-weekly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput } from './region-mapping-create-or-connect-without-resource-metrics-weekly.input';
import { RegionMappingUpsertWithoutResourceMetricsWeeklyInput } from './region-mapping-upsert-without-resource-metrics-weekly.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { RegionMappingUpdateWithoutResourceMetricsWeeklyInput } from './region-mapping-update-without-resource-metrics-weekly.input';

@InputType()
export class RegionMappingUpdateOneWithoutResourceMetricsWeeklyNestedInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput)
    create?: RegionMappingCreateWithoutResourceMetricsWeeklyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput;

    @Field(() => RegionMappingUpsertWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => RegionMappingUpsertWithoutResourceMetricsWeeklyInput)
    upsert?: RegionMappingUpsertWithoutResourceMetricsWeeklyInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingUpdateWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsWeeklyInput)
    update?: RegionMappingUpdateWithoutResourceMetricsWeeklyInput;
}
