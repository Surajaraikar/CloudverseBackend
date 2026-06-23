import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ProductAssetType } from '../prisma/product-asset-type.enum';

@ObjectType()
export class ProductMappingMaxAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    resourceDataId?: number;

    @Field(() => Int, {nullable:true})
    orgId?: number;

    @Field(() => Int, {nullable:true})
    productId?: number;

    @Field(() => String, {nullable:true})
    productName?: string;

    @Field(() => ProductAssetType, {nullable:true})
    assetType?: keyof typeof ProductAssetType;

    @Field(() => Int, {nullable:true})
    percentValue?: number;

    @Field(() => Int, {nullable:true})
    createdBy?: number;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: boolean;
}
