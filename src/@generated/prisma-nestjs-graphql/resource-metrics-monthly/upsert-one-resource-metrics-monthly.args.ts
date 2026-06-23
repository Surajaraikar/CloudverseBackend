import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyCreateInput } from './resource-metrics-monthly-create.input';
import { ResourceMetricsMonthlyUpdateInput } from './resource-metrics-monthly-update.input';

@ArgsType()
export class UpsertOneResourceMetricsMonthlyArgs {

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    where!: ResourceMetricsMonthlyWhereUniqueInput;

    @Field(() => ResourceMetricsMonthlyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateInput)
    create!: ResourceMetricsMonthlyCreateInput;

    @Field(() => ResourceMetricsMonthlyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyUpdateInput)
    update!: ResourceMetricsMonthlyUpdateInput;
}
