import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateInput } from './resource-metrics-daily-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneResourceMetricsDailyArgs {

    @Field(() => ResourceMetricsDailyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsDailyCreateInput)
    @ValidateNested()
    data!: ResourceMetricsDailyCreateInput;
}
