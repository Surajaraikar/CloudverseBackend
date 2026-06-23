import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyCreateInput } from './resource-metrics-weekly-create.input';
import { ResourceMetricsWeeklyUpdateInput } from './resource-metrics-weekly-update.input';

@ArgsType()
export class UpsertOneResourceMetricsWeeklyArgs {

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    where!: ResourceMetricsWeeklyWhereUniqueInput;

    @Field(() => ResourceMetricsWeeklyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateInput)
    create!: ResourceMetricsWeeklyCreateInput;

    @Field(() => ResourceMetricsWeeklyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyUpdateInput)
    update!: ResourceMetricsWeeklyUpdateInput;
}
