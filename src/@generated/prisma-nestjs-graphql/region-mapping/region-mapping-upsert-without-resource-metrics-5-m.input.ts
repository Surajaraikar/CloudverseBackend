import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingUpdateWithoutResourceMetrics5mInput } from './region-mapping-update-without-resource-metrics-5-m.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetrics5mInput } from './region-mapping-create-without-resource-metrics-5-m.input';

@InputType()
export class RegionMappingUpsertWithoutResourceMetrics5mInput {

    @Field(() => RegionMappingUpdateWithoutResourceMetrics5mInput, {nullable:false})
    @Type(() => RegionMappingUpdateWithoutResourceMetrics5mInput)
    update!: RegionMappingUpdateWithoutResourceMetrics5mInput;

    @Field(() => RegionMappingCreateWithoutResourceMetrics5mInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetrics5mInput)
    create!: RegionMappingCreateWithoutResourceMetrics5mInput;
}
