import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceMetricsMonthlyInput } from './region-mapping-create-without-resource-metrics-monthly.input';

@InputType()
export class RegionMappingCreateOrConnectWithoutResourceMetricsMonthlyInput {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceMetricsMonthlyInput)
    create!: RegionMappingCreateWithoutResourceMetricsMonthlyInput;
}
