import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceTypeUpdateWithoutCategoryInput } from './resource-type-update-without-category.input';

@InputType()
export class ResourceTypeUpdateWithWhereUniqueWithoutCategoryInput {

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;

    @Field(() => ResourceTypeUpdateWithoutCategoryInput, {nullable:false})
    @Type(() => ResourceTypeUpdateWithoutCategoryInput)
    data!: ResourceTypeUpdateWithoutCategoryInput;
}
