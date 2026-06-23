import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetricsHourlyUpdateManyMutationInput } from './resource-metrics-hourly-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyWhereInput } from './resource-metrics-hourly-where.input';

@ArgsType()
export class UpdateManyResourceMetricsHourlyArgs {

    @Field(() => ResourceMetricsHourlyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateManyMutationInput)
    data!: ResourceMetricsHourlyUpdateManyMutationInput;

    @Field(() => ResourceMetricsHourlyWhereInput, {nullable:true})
    @Type(() => ResourceMetricsHourlyWhereInput)
    where?: ResourceMetricsHourlyWhereInput;
}
