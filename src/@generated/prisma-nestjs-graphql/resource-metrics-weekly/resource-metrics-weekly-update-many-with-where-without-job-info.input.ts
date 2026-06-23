import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsWeeklyScalarWhereInput } from './resource-metrics-weekly-scalar-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsWeeklyUpdateManyMutationInput } from './resource-metrics-weekly-update-many-mutation.input';

@InputType()
export class ResourceMetricsWeeklyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => ResourceMetricsWeeklyScalarWhereInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyScalarWhereInput)
    where!: ResourceMetricsWeeklyScalarWhereInput;

    @Field(() => ResourceMetricsWeeklyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsWeeklyUpdateManyMutationInput)
    data!: ResourceMetricsWeeklyUpdateManyMutationInput;
}
