import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateInput } from './resource-metrics-weekly-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneResourceMetricsWeeklyArgs {

    @Field(() => ResourceMetricsWeeklyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateInput)
    @ValidateNested()
    data!: ResourceMetricsWeeklyCreateInput;
}
