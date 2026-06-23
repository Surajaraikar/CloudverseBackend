import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { ResourceCategoryCreateNestedOneWithoutResourceTypesInput } from '../resource-category/resource-category-create-nested-one-without-resource-types.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ResourceTypeCreateWithoutJobInfoInput {

    @Field(() => String, {nullable:false})
    @Validator.IsOptional()
    @Validator.IsString()
    name!: string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    label?: string;

    @HideField()
    category!: ResourceCategoryCreateNestedOneWithoutResourceTypesInput;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;
}
