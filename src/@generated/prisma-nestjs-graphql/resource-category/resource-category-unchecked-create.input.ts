import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { ResourceCategoryType } from '../prisma/resource-category-type.enum';
import { ResourceTypeUncheckedCreateNestedManyWithoutCategoryInput } from '../resource-type/resource-type-unchecked-create-nested-many-without-category.input';

@InputType()
export class ResourceCategoryUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:false})
    @Validator.IsOptional()
    @Validator.IsString()
    name!: string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    label?: string;

    @Field(() => ResourceCategoryType, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(ResourceCategoryType)
    type?: keyof typeof ResourceCategoryType;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    updatedAt?: Date | string;

    @Field(() => ResourceTypeUncheckedCreateNestedManyWithoutCategoryInput, {nullable:true})
    resourceTypes?: ResourceTypeUncheckedCreateNestedManyWithoutCategoryInput;
}
