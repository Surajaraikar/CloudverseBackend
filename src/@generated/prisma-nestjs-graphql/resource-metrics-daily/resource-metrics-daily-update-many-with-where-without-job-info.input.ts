import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetricsDailyScalarWhereInput } from './resource-metrics-daily-scalar-where.input';
import { Type } from 'class-transformer';
import { ResourceMetricsDailyUpdateManyMutationInput } from './resource-metrics-daily-update-many-mutation.input';

@InputType()
export class ResourceMetricsDailyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => ResourceMetricsDailyScalarWhereInput, {nullable:false})
    @Type(() => ResourceMetricsDailyScalarWhereInput)
    where!: ResourceMetricsDailyScalarWhereInput;

    @Field(() => ResourceMetricsDailyUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetricsDailyUpdateManyMutationInput)
    data!: ResourceMetricsDailyUpdateManyMutationInput;
}
