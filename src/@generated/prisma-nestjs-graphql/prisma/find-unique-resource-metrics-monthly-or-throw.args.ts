import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereUniqueInput } from '../resource-metrics-monthly/resource-metrics-monthly-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceMetricsMonthlyOrThrowArgs {

    @Field(() => ResourceMetricsMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyWhereUniqueInput)
    where!: ResourceMetricsMonthlyWhereUniqueInput;
}
