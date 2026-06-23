import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ResourceDataCreateNestedOneWithoutProductMappingInput } from '../resource-data/resource-data-create-nested-one-without-product-mapping.input';
import { HideField } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { ProductAssetType } from '../prisma/product-asset-type.enum';

@InputType()
export class ProductMappingCreateInput {

    @Field(() => Int, {nullable:false})
    orgId!: number;

    @HideField()
    resourceData!: ResourceDataCreateNestedOneWithoutProductMappingInput;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    productId!: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    productName!: string;

    @Field(() => ProductAssetType, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(ProductAssetType)
    assetType!: keyof typeof ProductAssetType;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    percentValue!: number;

    @HideField()
    createdBy?: number;

    @HideField()
    updatedBy?: number;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    isDeleted?: boolean;
}
