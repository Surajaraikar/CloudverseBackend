import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataScalarWhereInput } from './resource-data-scalar-where.input';
import { Type } from 'class-transformer';
import { ResourceDataUpdateManyMutationInput } from './resource-data-update-many-mutation.input';

@InputType()
export class ResourceDataUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => ResourceDataScalarWhereInput, {nullable:false})
    @Type(() => ResourceDataScalarWhereInput)
    where!: ResourceDataScalarWhereInput;

    @Field(() => ResourceDataUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceDataUpdateManyMutationInput)
    data!: ResourceDataUpdateManyMutationInput;
}
