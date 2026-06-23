import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyUpdateInput } from './resource-metrics-monthly-update.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyWhereUniqueInput } from './resource-metrics-monthly-where-unique.input';

@ArgsType()
export class UpdateOneResourceMetricsMonthlyArgs {

    @Field(() => ResourceMetricsMonthlyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyUpdateInput)
    data!: ResourceMetricsMonthlyUpdateInput;

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    where!: ResourceMetricsMonthlyWhereUniqueInput;
}
