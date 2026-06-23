import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceMetrics5mScalarWhereInput } from './resource-metrics-5-m-scalar-where.input';
import { Type } from 'class-transformer';
import { ResourceMetrics5mUpdateManyMutationInput } from './resource-metrics-5-m-update-many-mutation.input';

@InputType()
export class ResourceMetrics5mUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => ResourceMetrics5mScalarWhereInput, {nullable:false})
    @Type(() => ResourceMetrics5mScalarWhereInput)
    where!: ResourceMetrics5mScalarWhereInput;

    @Field(() => ResourceMetrics5mUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceMetrics5mUpdateManyMutationInput)
    data!: ResourceMetrics5mUpdateManyMutationInput;
}
