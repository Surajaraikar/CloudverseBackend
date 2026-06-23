import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyUpdateInput } from './resource-metrics-hourly-update.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyWhereUniqueInput } from './resource-metrics-hourly-where-unique.input';

@ArgsType()
export class UpdateOneResourceMetricsHourlyArgs {

    @Field(() => ResourceMetricsHourlyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateInput)
    data!: ResourceMetricsHourlyUpdateInput;

    @Field(() => ResourceMetricsHourlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyWhereUniqueInput)
    where!: ResourceMetricsHourlyWhereUniqueInput;
}
