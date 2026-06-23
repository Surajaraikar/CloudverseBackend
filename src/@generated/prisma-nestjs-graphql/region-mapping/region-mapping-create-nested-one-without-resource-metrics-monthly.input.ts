import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsMonthlyInput } from './region-mapping-create-without-resource-metrics-monthly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput } from './region-mapping-create-or-connect-without-resource-metrics-monthly.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@InputType()
export class RegionMappingCreateNestedOneWithoutResourceMetricsMonthlyInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput)
    create?: RegionMappingCreateWithoutResourceMetricsMonthlyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;
}
