import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductAssetType } from './product-asset-type.enum';

@InputType()
export class NestedEnumProductAssetTypeFilter {

    @Field(() => ProductAssetType, {nullable:true})
    equals?: keyof typeof ProductAssetType;

    @Field(() => [ProductAssetType], {nullable:true})
    in?: Array<keyof typeof ProductAssetType>;

    @Field(() => [ProductAssetType], {nullable:true})
    notIn?: Array<keyof typeof ProductAssetType>;

    @Field(() => NestedEnumProductAssetTypeFilter, {nullable:true})
    not?: NestedEnumProductAssetTypeFilter;
}
