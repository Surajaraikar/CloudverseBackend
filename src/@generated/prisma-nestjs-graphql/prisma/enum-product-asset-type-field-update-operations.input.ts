import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductAssetType } from './product-asset-type.enum';

@InputType()
export class EnumProductAssetTypeFieldUpdateOperationsInput {

    @Field(() => ProductAssetType, {nullable:true})
    set?: keyof typeof ProductAssetType;
}
