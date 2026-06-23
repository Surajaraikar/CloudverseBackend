import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateWithoutCategoryInput } from './resource-type-create-without-category.input';

@InputType()
export class ResourceTypeCreateOrConnectWithoutCategoryInput {

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;

    @Field(() => ResourceTypeCreateWithoutCategoryInput, {nullable:false})
    @Type(() => ResourceTypeCreateWithoutCategoryInput)
    create!: ResourceTypeCreateWithoutCategoryInput;
}
