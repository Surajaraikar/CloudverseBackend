import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyWhereUniqueInput } from './resource-metrics-daily-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyCreateInput } from './resource-metrics-daily-create.input';
import { ResourceMetricsDailyUpdateInput } from './resource-metrics-daily-update.input';

@ArgsType()
export class UpsertOneResourceMetricsDailyArgs {

    @Field(() => ResourceMetricsDailyWhereUniqueInput, {nullable:false})
    @Type(() => ResourceMetricsDailyWhereUniqueInput)
    where!: ResourceMetricsDailyWhereUniqueInput;

    @Field(() => ResourceMetricsDailyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsDailyCreateInput)
    create!: ResourceMetricsDailyCreateInput;

    @Field(() => ResourceMetricsDailyUpdateInput, {nullable:false})
    @Type(() => ResourceMetricsDailyUpdateInput)
    update!: ResourceMetricsDailyUpdateInput;
}
