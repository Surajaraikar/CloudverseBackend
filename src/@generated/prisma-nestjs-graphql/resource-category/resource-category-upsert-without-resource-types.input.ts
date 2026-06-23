import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryUpdateWithoutResourceTypesInput } from './resource-category-update-without-resource-types.input';
import { Type } from 'class-transformer';
import { ResourceCategoryCreateWithoutResourceTypesInput } from './resource-category-create-without-resource-types.input';

@InputType()
export class ResourceCategoryUpsertWithoutResourceTypesInput {

    @Field(() => ResourceCategoryUpdateWithoutResourceTypesInput, {nullable:false})
    @Type(() => ResourceCategoryUpdateWithoutResourceTypesInput)
    update!: ResourceCategoryUpdateWithoutResourceTypesInput;

    @Field(() => ResourceCategoryCreateWithoutResourceTypesInput, {nullable:false})
    @Type(() => ResourceCategoryCreateWithoutResourceTypesInput)
    create!: ResourceCategoryCreateWithoutResourceTypesInput;
}
