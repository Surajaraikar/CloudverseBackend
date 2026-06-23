import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyCreateManyInput } from './resource-metrics-hourly-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceMetricsHourlyArgs {

    @Field(() => [ResourceMetricsHourlyCreateManyInput], {nullable:false})
    @Type(() => ResourceMetricsHourlyCreateManyInput)
    data!: Array<ResourceMetricsHourlyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
