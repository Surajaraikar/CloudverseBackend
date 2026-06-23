import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryWhereUniqueInput } from './resource-category-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceCategoryCreateWithoutResourceTypesInput } from './resource-category-create-without-resource-types.input';

@InputType()
export class ResourceCategoryCreateOrConnectWithoutResourceTypesInput {

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:false})
    @Type(() => ResourceCategoryWhereUniqueInput)
    where!: ResourceCategoryWhereUniqueInput;

    @Field(() => ResourceCategoryCreateWithoutResourceTypesInput, {nullable:false})
    @Type(() => ResourceCategoryCreateWithoutResourceTypesInput)
    create!: ResourceCategoryCreateWithoutResourceTypesInput;
}
