import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyCreateManyInput } from './resource-metrics-monthly-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceMetricsMonthlyArgs {

    @Field(() => [ResourceMetricsMonthlyCreateManyInput], {nullable:false})
    @Type(() => ResourceMetricsMonthlyCreateManyInput)
    data!: Array<ResourceMetricsMonthlyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
