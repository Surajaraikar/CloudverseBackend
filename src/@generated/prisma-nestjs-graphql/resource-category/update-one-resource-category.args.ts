import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryUpdateInput } from './resource-category-update.input';
import { Type } from 'class-transformer';
import { ResourceCategoryWhereUniqueInput } from './resource-category-where-unique.input';

@ArgsType()
export class UpdateOneResourceCategoryArgs {

    @Field(() => ResourceCategoryUpdateInput, {nullable:false})
    @Type(() => ResourceCategoryUpdateInput)
    data!: ResourceCategoryUpdateInput;

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:false})
    @Type(() => ResourceCategoryWhereUniqueInput)
    where!: ResourceCategoryWhereUniqueInput;
}
