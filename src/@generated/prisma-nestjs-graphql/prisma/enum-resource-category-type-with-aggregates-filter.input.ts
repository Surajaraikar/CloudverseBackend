import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryType } from './resource-category-type.enum';
import { NestedEnumResourceCategoryTypeWithAggregatesFilter } from './nested-enum-resource-category-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumResourceCategoryTypeFilter } from './nested-enum-resource-category-type-filter.input';

@InputType()
export class EnumResourceCategoryTypeWithAggregatesFilter {

    @Field(() => ResourceCategoryType, {nullable:true})
    equals?: keyof typeof ResourceCategoryType;

    @Field(() => [ResourceCategoryType], {nullable:true})
    in?: Array<keyof typeof ResourceCategoryType>;

    @Field(() => [ResourceCategoryType], {nullable:true})
    notIn?: Array<keyof typeof ResourceCategoryType>;

    @Field(() => NestedEnumResourceCategoryTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumResourceCategoryTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumResourceCategoryTypeFilter, {nullable:true})
    _min?: NestedEnumResourceCategoryTypeFilter;

    @Field(() => NestedEnumResourceCategoryTypeFilter, {nullable:true})
    _max?: NestedEnumResourceCategoryTypeFilter;
}
