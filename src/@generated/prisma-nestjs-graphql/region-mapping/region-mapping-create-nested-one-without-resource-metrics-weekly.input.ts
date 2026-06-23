import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsWeeklyInput } from './region-mapping-create-without-resource-metrics-weekly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput } from './region-mapping-create-or-connect-without-resource-metrics-weekly.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@InputType()
export class RegionMappingCreateNestedOneWithoutResourceMetricsWeeklyInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput)
    create?: RegionMappingCreateWithoutResourceMetricsWeeklyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;
}
