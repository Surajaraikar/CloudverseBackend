import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeUpdateManyMutationInput } from './resource-type-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceTypeWhereInput } from './resource-type-where.input';

@ArgsType()
export class UpdateManyResourceTypeArgs {

    @Field(() => ResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceTypeUpdateManyMutationInput)
    data!: ResourceTypeUpdateManyMutationInput;

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    @Type(() => ResourceTypeWhereInput)
    where?: ResourceTypeWhereInput;
}
