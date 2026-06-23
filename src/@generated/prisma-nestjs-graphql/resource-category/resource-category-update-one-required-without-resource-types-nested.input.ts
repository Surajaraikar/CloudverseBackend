import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryCreateWithoutResourceTypesInput } from './resource-category-create-without-resource-types.input';
import { Type } from 'class-transformer';
import { ResourceCategoryCreateOrConnectWithoutResourceTypesInput } from './resource-category-create-or-connect-without-resource-types.input';
import { ResourceCategoryUpsertWithoutResourceTypesInput } from './resource-category-upsert-without-resource-types.input';
import { ResourceCategoryWhereUniqueInput } from './resource-category-where-unique.input';
import { ResourceCategoryUpdateWithoutResourceTypesInput } from './resource-category-update-without-resource-types.input';

@InputType()
export class ResourceCategoryUpdateOneRequiredWithoutResourceTypesNestedInput {

    @Field(() => ResourceCategoryCreateWithoutResourceTypesInput, {nullable:true})
    @Type(() => ResourceCategoryCreateWithoutResourceTypesInput)
    create?: ResourceCategoryCreateWithoutResourceTypesInput;

    @Field(() => ResourceCategoryCreateOrConnectWithoutResourceTypesInput, {nullable:true})
    @Type(() => ResourceCategoryCreateOrConnectWithoutResourceTypesInput)
    connectOrCreate?: ResourceCategoryCreateOrConnectWithoutResourceTypesInput;

    @Field(() => ResourceCategoryUpsertWithoutResourceTypesInput, {nullable:true})
    @Type(() => ResourceCategoryUpsertWithoutResourceTypesInput)
    upsert?: ResourceCategoryUpsertWithoutResourceTypesInput;

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:true})
    @Type(() => ResourceCategoryWhereUniqueInput)
    connect?: ResourceCategoryWhereUniqueInput;

    @Field(() => ResourceCategoryUpdateWithoutResourceTypesInput, {nullable:true})
    @Type(() => ResourceCategoryUpdateWithoutResourceTypesInput)
    update?: ResourceCategoryUpdateWithoutResourceTypesInput;
}
