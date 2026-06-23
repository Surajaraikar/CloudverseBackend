import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { ResourceCategoryCreateNestedOneWithoutResourceTypesInput } from '../resource-category/resource-category-create-nested-one-without-resource-types.input';
import { HideField } from '@nestjs/graphql';
import { JobInfoCreateNestedManyWithoutResourceTypeInput } from '../job-info/job-info-create-nested-many-without-resource-type.input';

@InputType()
export class ResourceTypeCreateInput {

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

    @HideField()
    jobInfo?: JobInfoCreateNestedManyWithoutResourceTypeInput;
}
