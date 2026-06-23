import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetricsDailyInput } from './region-mapping-create-without-resource-metrics-daily.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput } from './region-mapping-create-or-connect-without-resource-metrics-daily.input';
import { RegionMappingUpsertWithoutResourceMetricsDailyInput } from './region-mapping-upsert-without-resource-metrics-daily.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { RegionMappingUpdateWithoutResourceMetricsDailyInput } from './region-mapping-update-without-resource-metrics-daily.input';

@InputType()
export class RegionMappingUpdateOneWithoutResourceMetricsDailyNestedInput {

    @Field(() => RegionMappingCreateWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetricsDailyInput)
    create?: RegionMappingCreateWithoutResourceMetricsDailyInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput;

    @Field(() => RegionMappingUpsertWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => RegionMappingUpsertWithoutResourceMetricsDailyInput)
    upsert?: RegionMappingUpsertWithoutResourceMetricsDailyInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingUpdateWithoutResourceMetricsDailyInput, {nullable:true})
    @Type(() => RegionMappingUpdateWithoutResourceMetricsDailyInput)
    update?: RegionMappingUpdateWithoutResourceMetricsDailyInput;
}
