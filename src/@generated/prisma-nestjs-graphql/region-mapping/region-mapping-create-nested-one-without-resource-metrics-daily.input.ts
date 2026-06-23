import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsDailyInput } from './region-mapping-create-without-resource-metrics-daily.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput } from './region-mapping-create-or-connect-without-resource-metrics-daily.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@InputType()
export class RegionMappingCreateNestedOneWithoutResourceMetricsDailyInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsDailyInput)
    create?: RegionMappingCreateWithoutResourceMetricsDailyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;
}
