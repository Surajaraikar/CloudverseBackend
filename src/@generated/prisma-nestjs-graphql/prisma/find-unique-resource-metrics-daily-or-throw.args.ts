import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereUniqueInput } from '../resource-metrics-daily/resource-metrics-daily-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceMetricsDailyOrThrowArgs {

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;
}
