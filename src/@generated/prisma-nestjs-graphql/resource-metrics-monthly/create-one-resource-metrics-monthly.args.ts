import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateInput } from './resource-metrics-monthly-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneResourceMetricsMonthlyArgs {

    @Field(() => ResourceMetricsMonthlyCreateInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateInput)
    @ValidateNested()
    data!: ResourceMetricsMonthlyCreateInput;
}
