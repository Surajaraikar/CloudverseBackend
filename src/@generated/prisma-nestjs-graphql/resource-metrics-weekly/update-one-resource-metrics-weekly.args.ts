import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyUpdateInput } from './resource-metrics-weekly-update.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyWhereUniqueInput } from './resource-metrics-weekly-where-unique.input';

@ArgsType()
export class UpdateOneResourceMetricsWeeklyArgs {

    @Field(() => ResourceMetricsWeeklyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyUpdateInput)
    data!: ResourceMetricsWeeklyUpdateInput;

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    where!: ResourceMetricsWeeklyWhereUniqueInput;
}
