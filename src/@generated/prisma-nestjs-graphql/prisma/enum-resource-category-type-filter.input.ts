import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryType } from './resource-category-type.enum';
import { NestedEnumResourceCategoryTypeFilter } from './nested-enum-resource-category-type-filter.input';

@InputType()
export class EnumResourceCategoryTypeFilter {

    @Field(() => ResourceCategoryType, {nullable:true})
    equals?: keyof typeof ResourceCategoryType;

    @Field(() => [ResourceCategoryType], {nullable:true})
    in?: Array<keyof typeof ResourceCategoryType>;

    @Field(() => [ResourceCategoryType], {nullable:true})
    notIn?: Array<keyof typeof ResourceCategoryType>;

    @Field(() => NestedEnumResourceCategoryTypeFilter, {nullable:true})
    not?: NestedEnumResourceCategoryTypeFilter;
}
