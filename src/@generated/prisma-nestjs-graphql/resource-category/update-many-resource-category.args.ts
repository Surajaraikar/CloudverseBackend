import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryUpdateManyMutationInput } from './resource-category-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceCategoryWhereInput } from './resource-category-where.input';

@ArgsType()
export class UpdateManyResourceCategoryArgs {

    @Field(() => ResourceCategoryUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceCategoryUpdateManyMutationInput)
    data!: ResourceCategoryUpdateManyMutationInput;

    @Field(() => ResourceCategoryWhereInput, {nullable:true})
    @Type(() => ResourceCategoryWhereInput)
    where?: ResourceCategoryWhereInput;
}
