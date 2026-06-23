import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryWhereUniqueInput } from './resource-category-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceCategoryCreateInput } from './resource-category-create.input';
import { ResourceCategoryUpdateInput } from './resource-category-update.input';

@ArgsType()
export class UpsertOneResourceCategoryArgs {

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:false})
    @Type(() => ResourceCategoryWhereUniqueInput)
    where!: ResourceCategoryWhereUniqueInput;

    @Field(() => ResourceCategoryCreateInput, {nullable:false})
    @Type(() => ResourceCategoryCreateInput)
    create!: ResourceCategoryCreateInput;

    @Field(() => ResourceCategoryUpdateInput, {nullable:false})
    @Type(() => ResourceCategoryUpdateInput)
    update!: ResourceCategoryUpdateInput;
}
