import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsMonthlyInput } from './region-mapping-create-without-resource-metrics-monthly.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput } from './region-mapping-create-or-connect-without-resource-metrics-monthly.input';
import { RegionMappingUpsertWithoutResourceMetricsMonthlyInput } from './region-mapping-upsert-without-resource-metrics-monthly.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { RegionMappingUpdateWithoutResourceMetricsMonthlyInput } from './region-mapping-update-without-resource-metrics-monthly.input';

@InputType()
export class RegionMappingUpdateOneWithoutResourceMetricsMonthlyNestedInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput)
    create?: RegionMappingCreateWithoutResourceMetricsMonthlyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput;

    @Field(() => RegionMappingUpsertWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => RegionMappingUpsertWithoutResourceMetricsMonthlyInput)
    upsert?: RegionMappingUpsertWithoutResourceMetricsMonthlyInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingUpdateWithoutResourceMetricsMonthlyInput, {nullable:true})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsMonthlyInput)
    update?: RegionMappingUpdateWithoutResourceMetricsMonthlyInput;
}
