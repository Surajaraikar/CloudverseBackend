import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeScalarWhereInput } from './resource-type-scalar-where.input';
import { Type } from 'class-transformer';
import { ResourceTypeUpdateManyMutationInput } from './resource-type-update-many-mutation.input';

@InputType()
export class ResourceTypeUpdateManyWithWhereWithoutCategoryInput {

    @Field(() => ResourceTypeScalarWhereInput, {nullable:false})
    @Type(() => ResourceTypeScalarWhereInput)
    where!: ResourceTypeScalarWhereInput;

    @Field(() => ResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceTypeUpdateManyMutationInput)
    data!: ResourceTypeUpdateManyMutationInput;
}
