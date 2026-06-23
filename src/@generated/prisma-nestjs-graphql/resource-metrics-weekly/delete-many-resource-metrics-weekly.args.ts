import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyWhereInput } from './resource-metrics-weekly-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceMetricsWeeklyArgs {

    @Field(() => ResourceMetricsWeeklyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsWeeklyWhereInput)
    where?: ResourceMetricsWeeklyWhereInput;
}
