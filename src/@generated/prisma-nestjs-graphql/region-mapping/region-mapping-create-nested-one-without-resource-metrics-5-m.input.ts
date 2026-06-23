import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceMetrics5mInput } from './region-mapping-create-without-resource-metrics-5-m.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceMetrics5mInput } from './region-mapping-create-or-connect-without-resource-metrics-5-m.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@InputType()
export class RegionMappingCreateNestedOneWithoutResourceMetrics5mInput {

    @Field(() => RegionMappingCreateWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceMetrics5mInput)
    create?: RegionMappingCreateWithoutResourceMetrics5mInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceMetrics5mInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceMetrics5mInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;
}
