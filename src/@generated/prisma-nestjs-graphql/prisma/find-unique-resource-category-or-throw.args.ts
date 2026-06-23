import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceCategoryWhereUniqueInput } from '../resource-category/resource-category-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceCategoryOrThrowArgs {

    @Field(() => ResourceCategoryWhereUniqueInput, {nullable:false})
    @Type(() => ResourceCategoryWhereUniqueInput)
    where!: ResourceCategoryWhereUniqueInput;
}
