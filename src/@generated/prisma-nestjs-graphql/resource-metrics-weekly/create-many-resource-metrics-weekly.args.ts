import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyCreateManyInput } from './resource-metrics-weekly-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceMetricsWeeklyArgs {

    @Field(() => [ResourceMetricsWeeklyCreateManyInput], {nullable:false})
    @Type(() => ResourceMetricsWeeklyCreateManyInput)
    data!: Array<ResourceMetricsWeeklyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
