import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetrics5mInput } from './region-mapping-create-without-resource-metrics-5-m.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetrics5mInput } from './region-mapping-create-or-connect-without-resource-metrics-5-m.input';
import { RegionMappingUpsertWithoutResourceMetrics5mInput } from './region-mapping-upsert-without-resource-metrics-5-m.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { RegionMappingUpdateWithoutResourceMetrics5mInput } from './region-mapping-update-without-resource-metrics-5-m.input';

@InputType()
export class RegionMappingUpdateOneWithoutResourceMetrics5mNestedInput {

    @Field(() => RegionMappingCreateWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetrics5mInput)
    create?: RegionMappingCreateWithoutResourceMetrics5mInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetrics5mInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetrics5mInput;

    @Field(() => RegionMappingUpsertWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => RegionMappingUpsertWithoutResourceMetrics5mInput)
    upsert?: RegionMappingUpsertWithoutResourceMetrics5mInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingUpdateWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => RegionMappingUpdateWithoutResourceMetrics5mInput)
    update?: RegionMappingUpdateWithoutResourceMetrics5mInput;
}
