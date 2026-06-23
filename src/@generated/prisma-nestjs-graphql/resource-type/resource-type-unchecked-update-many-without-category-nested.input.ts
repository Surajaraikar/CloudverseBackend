import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeCreateWithoutCategoryInput } from './resource-type-create-without-category.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateOrConnectWithoutCategoryInput } from './resource-type-create-or-connect-without-category.input';
import { ResourceTypeUpsertWithWhereUniqueWithoutCategoryInput } from './resource-type-upsert-with-where-unique-without-category.input';
import { ResourceTypeCreateManyCategoryInputEnvelope } from './resource-type-create-many-category-input-envelope.input';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { ResourceTypeUpdateWithWhereUniqueWithoutCategoryInput } from './resource-type-update-with-where-unique-without-category.input';
import { ResourceTypeUpdateManyWithWhereWithoutCategoryInput } from './resource-type-update-many-with-where-without-category.input';
import { ResourceTypeScalarWhereInput } from './resource-type-scalar-where.input';

@InputType()
export class ResourceTypeUncheckedUpdateManyWithoutCategoryNestedInput {

    @Field(() => [ResourceTypeCreateWithoutCategoryInput], {nullable:true})
    @Type(() => ResourceTypeCreateWithoutCategoryInput)
    create?: Array<ResourceTypeCreateWithoutCategoryInput>;

    @Field(() => [ResourceTypeCreateOrConnectWithoutCategoryInput], {nullable:true})
    @Type(() => ResourceTypeCreateOrConnectWithoutCategoryInput)
    connectOrCreate?: Array<ResourceTypeCreateOrConnectWithoutCategoryInput>;

    @Field(() => [ResourceTypeUpsertWithWhereUniqueWithoutCategoryInput], {nullable:true})
    @Type(() => ResourceTypeUpsertWithWhereUniqueWithoutCategoryInput)
    upsert?: Array<ResourceTypeUpsertWithWhereUniqueWithoutCategoryInput>;

    @Field(() => ResourceTypeCreateManyCategoryInputEnvelope, {nullable:true})
    @Type(() => ResourceTypeCreateManyCategoryInputEnvelope)
    createMany?: ResourceTypeCreateManyCategoryInputEnvelope;

    @Field(() => [ResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => ResourceTypeWhereUniqueInput)
    set?: Array<ResourceTypeWhereUniqueInput>;

    @Field(() => [ResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => ResourceTypeWhereUniqueInput)
    disconnect?: Array<ResourceTypeWhereUniqueInput>;

    @Field(() => [ResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => ResourceTypeWhereUniqueInput)
    delete?: Array<ResourceTypeWhereUniqueInput>;

    @Field(() => [ResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => ResourceTypeWhereUniqueInput)
    connect?: Array<ResourceTypeWhereUniqueInput>;

    @Field(() => [ResourceTypeUpdateWithWhereUniqueWithoutCategoryInput], {nullable:true})
    @Type(() => ResourceTypeUpdateWithWhereUniqueWithoutCategoryInput)
    update?: Array<ResourceTypeUpdateWithWhereUniqueWithoutCategoryInput>;

    @Field(() => [ResourceTypeUpdateManyWithWhereWithoutCategoryInput], {nullable:true})
    @Type(() => ResourceTypeUpdateManyWithWhereWithoutCategoryInput)
    updateMany?: Array<ResourceTypeUpdateManyWithWhereWithoutCategoryInput>;

    @Field(() => [ResourceTypeScalarWhereInput], {nullable:true})
    @Type(() => ResourceTypeScalarWhereInput)
    deleteMany?: Array<ResourceTypeScalarWhereInput>;
}
