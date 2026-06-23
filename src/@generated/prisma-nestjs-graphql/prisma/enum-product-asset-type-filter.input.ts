import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductAssetType } from './product-asset-type.enum';
import { NestedEnumProductAssetTypeFilter } from './nested-enum-product-asset-type-filter.input';

@InputType()
export class EnumProductAssetTypeFilter {

    @Field(() => ProductAssetType, {nullable:true})
    equals?: keyof typeof ProductAssetType;

    @Field(() => [ProductAssetType], {nullable:true})
    in?: Array<keyof typeof ProductAssetType>;

    @Field(() => [ProductAssetType], {nullable:true})
    notIn?: Array<keyof typeof ProductAssetType>;

    @Field(() => NestedEnumProductAssetTypeFilter, {nullable:true})
    not?: NestedEnumProductAssetTypeFilter;
}
