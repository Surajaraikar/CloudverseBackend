import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyWhereInput } from './resource-metrics-monthly-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceMetricsMonthlyArgs {

    @Field(() => ResourceMetricsMonthlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsMonthlyWhereInput)
    where?: ResourceMetricsMonthlyWhereInput;
}
