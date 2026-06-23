import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { ResourceDataUpdateOneRequiredWithoutProductMappingNestedInput } from '../resource-data/resource-data-update-one-required-without-product-mapping-nested.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumProductAssetTypeFieldUpdateOperationsInput } from '../prisma/enum-product-asset-type-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { HideField } from '@nestjs/graphql';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';

@InputType()
export class ProductMappingUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    orgId?: IntFieldUpdateOperationsInput;

    @Field(() => ResourceDataUpdateOneRequiredWithoutProductMappingNestedInput, {nullable:true})
    resourceData?: ResourceDataUpdateOneRequiredWithoutProductMappingNestedInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    productId?: IntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    productName?: StringFieldUpdateOperationsInput;

    @Field(() => EnumProductAssetTypeFieldUpdateOperationsInput, {nullable:true})
    assetType?: EnumProductAssetTypeFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    percentValue?: IntFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    createdBy?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    updatedBy?: NullableIntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @HideField()
    isDeleted?: BoolFieldUpdateOperationsInput;
}
