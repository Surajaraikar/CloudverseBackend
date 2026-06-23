import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyCreateInput } from './resource-metrics-hourly-create.input';
import { ResourceMetricsHourlyUpdateInput } from './resource-metrics-hourly-update.input';

@ArgsType()
export class UpsertOneResourceMetricsHourlyArgs {

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;

    @Field(() => ResourceMetricsHourlyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateInput)
    create!: ResourceMetricsHourlyCreateInput;

    @Field(() => ResourceMetricsHourlyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateInput)
    update!: ResourceMetricsHourlyUpdateInput;
}
