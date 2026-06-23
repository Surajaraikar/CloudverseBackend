import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsWeeklyInput } from './region-mapping-create-without-resource-metrics-weekly.input';

@InputType()
export class RegionMappingCreateOrConnectWithoutResourceMetricsWeeklyInput {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsWeeklyInput)
    create!: RegionMappingCreateWithoutResourceMetricsWeeklyInput;
}
