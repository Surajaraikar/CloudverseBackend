import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereInput } from './resource-metrics-daily-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceMetricsDailyArgs {

    @Field(() => ResourceMetricsDailyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsDailyWhereInput)
    where?: ResourceMetricsDailyWhereInput;
}
