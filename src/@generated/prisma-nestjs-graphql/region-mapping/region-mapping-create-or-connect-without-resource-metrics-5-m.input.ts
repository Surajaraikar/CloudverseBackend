import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetrics5mInput } from './region-mapping-create-without-resource-metrics-5-m.input';

@InputType()
export class RegionMappingCreateOrConnectWithoutResourceMetrics5mInput {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateWithoutResourceMetrics5mInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetrics5mInput)
    create!: RegionMappingCreateWithoutResourceMetrics5mInput;
}
