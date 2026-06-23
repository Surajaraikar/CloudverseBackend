import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyWhereInput } from './resource-metrics-hourly-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceMetricsHourlyArgs {

    @Field(() => ResourceMetricsHourlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereInput)
    where?: ResourceMetricsHourlyWhereInput;
}
