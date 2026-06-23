import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductAssetType } from './product-asset-type.enum';
import { NestedEnumProductAssetTypeWithAggregatesFilter } from './nested-enum-product-asset-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumProductAssetTypeFilter } from './nested-enum-product-asset-type-filter.input';

@InputType()
export class EnumProductAssetTypeWithAggregatesFilter {

    @Field(() => ProductAssetType, {nullable:true})
    equals?: keyof typeof ProductAssetType;

    @Field(() => [ProductAssetType], {nullable:true})
    in?: Array<keyof typeof ProductAssetType>;

    @Field(() => [ProductAssetType], {nullable:true})
    notIn?: Array<keyof typeof ProductAssetType>;

    @Field(() => NestedEnumProductAssetTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumProductAssetTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumProductAssetTypeFilter, {nullable:true})
    _min?: NestedEnumProductAssetTypeFilter;

    @Field(() => NestedEnumProductAssetTypeFilter, {nullable:true})
    _max?: NestedEnumProductAssetTypeFilter;
}
