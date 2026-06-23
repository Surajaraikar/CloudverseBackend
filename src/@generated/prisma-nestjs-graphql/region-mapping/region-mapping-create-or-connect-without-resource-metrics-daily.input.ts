import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsDailyInput } from './region-mapping-create-without-resource-metrics-daily.input';

@InputType()
export class RegionMappingCreateOrConnectWithoutResourceMetricsDailyInput {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsDailyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsDailyInput)
    create!: RegionMappingCreateWithoutResourceMetricsDailyInput;
}
