import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereUniqueInput } from '../resource-metrics-weekly/resource-metrics-weekly-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceMetricsWeeklyOrThrowArgs {

    @Field(() => ResourceMetricsWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyWhereUniqueInput)
    where!: ResourceMetricsWeeklyWhereUniqueInput;
}
