import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyUpdateInput } from './resource-metrics-daily-update.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';

@ArgsType()
export class UpdateOneResourceMetricsDailyArgs {

    @Field(() => ResourceMetricsDailyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsDailyUpdateInput)
    data!: ResourceMetricsDailyUpdateInput;

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;
}
