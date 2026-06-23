import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceTypeUpdateWithoutCategoryInput } from './resource-type-update-without-category.input';
import { ResourceTypeCreateWithoutCategoryInput } from './resource-type-create-without-category.input';

@InputType()
export class ResourceTypeUpsertWithWhereUniqueWithoutCategoryInput {

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;

    @Field(() => ResourceTypeUpdateWithoutCategoryInput, {nullable:false})
    @Type(() => ResourceTypeUpdateWithoutCategoryInput)
    update!: ResourceTypeUpdateWithoutCategoryInput;

    @Field(() => ResourceTypeCreateWithoutCategoryInput, {nullable:false})
    @Type(() => ResourceTypeCreateWithoutCategoryInput)
    create!: ResourceTypeCreateWithoutCategoryInput;
}
