import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { ProductAssetType } from '../prisma/product-asset-type.enum';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ProductMappingUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    resourceDataId!: number;

    @Field(() => Int, {nullable:false})
    orgId!: number;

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

    @Field(() => Int, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsNumber()
    createdBy?: number;

    @Field(() => Int, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsNumber()
    updatedBy?: number;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    isDeleted?: boolean;
}
