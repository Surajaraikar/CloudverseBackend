import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsMonthlyScalarWhereInput } from './resource-metrics-monthly-scalar-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsMonthlyUpdateManyMutationInput } from './resource-metrics-monthly-update-many-mutation.input';

@InputType()
export class ResourceMetricsMonthlyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => ResourceMetricsMonthlyScalarWhereInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyScalarWhereInput)
    where!: ResourceMetricsMonthlyScalarWhereInput;

    @Field(() => ResourceMetricsMonthlyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsMonthlyUpdateManyMutationInput)
    data!: ResourceMetricsMonthlyUpdateManyMutationInput;
}
