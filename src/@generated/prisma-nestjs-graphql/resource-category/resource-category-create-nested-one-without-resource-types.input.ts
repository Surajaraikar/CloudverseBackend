import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryCreateWithoutResourceTypesInput } from './resource-category-create-without-resource-types.input';
import { Type } from 'class-transformer';
import { ResourceCategoryCreateOrConnectWithoutResourceTypesInput } from './resource-category-create-or-connect-without-resource-types.input';
import { ResourceCategoryWhereUniqueInput } from './resource-category-where-unique.input';

@InputType()
export class ResourceCategoryCreateNestedOneWithoutResourceTypesInput {

    @Field(() => ResourceCategoryCreateWithoutResourceTypesInput, {nullable:true})
    @Type(() => ResourceCategoryCreateWithoutResourceTypesInput)
    create?: ResourceCategoryCreateWithoutResourceTypesInput;

    @Field(() => ResourceCategoryCreateOrConnectWithoutResourceTypesInput, {nullable:true})
    @Type(() => ResourceCategoryCreateOrConnectWithoutResourceTypesInput)
    connectOrCreate?: ResourceCategoryCreateOrConnectWithoutResourceTypesInput;

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:true})
    @Type(() => ResourceCategoryWhereUniqueInput)
    connect?: ResourceCategoryWhereUniqueInput;
}
