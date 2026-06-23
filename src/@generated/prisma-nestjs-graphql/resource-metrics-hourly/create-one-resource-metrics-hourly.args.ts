import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateInput } from './resource-metrics-hourly-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneResourceMetricsHourlyArgs {

    @Field(() => ResourceMetricsHourlyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateInput)
    @ValidateNested()
    data!: ResourceMetricsHourlyCreateInput;
}
