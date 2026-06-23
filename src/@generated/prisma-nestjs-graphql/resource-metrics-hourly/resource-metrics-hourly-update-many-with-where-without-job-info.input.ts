import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsHourlyScalarWhereInput } from './resource-metrics-hourly-scalar-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsHourlyUpdateManyMutationInput } from './resource-metrics-hourly-update-many-mutation.input';

@InputType()
export class ResourceMetricsHourlyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => ResourceMetricsHourlyScalarWhereInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyScalarWhereInput)
    where!: ResourceMetricsHourlyScalarWhereInput;

    @Field(() => ResourceMetricsHourlyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsHourlyUpdateManyMutationInput)
    data!: ResourceMetricsHourlyUpdateManyMutationInput;
}
