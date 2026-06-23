import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeCreateWithoutCategoryInput } from './resource-type-create-without-category.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateOrConnectWithoutCategoryInput } from './resource-type-create-or-connect-without-category.input';
import { ResourceTypeCreateManyCategoryInputEnvelope } from './resource-type-create-many-category-input-envelope.input';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';

@InputType()
export class ResourceTypeUncheckedCreateNestedManyWithoutCategoryInput {

    @Field(() => [ResourceTypeCreateWithoutCategoryInput], {nullable:true})
    @Type(() => ResourceTypeCreateWithoutCategoryInput)
    create?: Array<ResourceTypeCreateWithoutCategoryInput>;

    @Field(() => [ResourceTypeCreateOrConnectWithoutCategoryInput], {nullable:true})
    @Type(() => ResourceTypeCreateOrConnectWithoutCategoryInput)
    connectOrCreate?: Array<ResourceTypeCreateOrConnectWithoutCategoryInput>;

    @Field(() => ResourceTypeCreateManyCategoryInputEnvelope, {nullable:true})
    @Type(() => ResourceTypeCreateManyCategoryInputEnvelope)
    createMany?: ResourceTypeCreateManyCategoryInputEnvelope;

    @Field(() => [ResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => ResourceTypeWhereUniqueInput)
    connect?: Array<ResourceTypeWhereUniqueInput>;
}
