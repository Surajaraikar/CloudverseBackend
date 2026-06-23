import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsDailyCreateManyInput } from './resource-metrics-daily-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceMetricsDailyArgs {

    @Field(() => [ResourceMetricsDailyCreateManyInput], {nullable:false})
    @Type(() => ResourceMetricsDailyCreateManyInput)
    data!: Array<ResourceMetricsDailyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
