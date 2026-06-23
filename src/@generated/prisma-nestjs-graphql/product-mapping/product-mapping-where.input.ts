import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { ResourceDataRelationFilter } from '../resource-data/resource-data-relation-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumProductAssetTypeFilter } from '../prisma/enum-product-asset-type-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { HideField } from '@nestjs/graphql';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class ProductMappingWhereInput {

    @Field(() => [ProductMappingWhereInput], {nullable:true})
    AND?: Array<ProductMappingWhereInput>;

    @Field(() => [ProductMappingWhereInput], {nullable:true})
    OR?: Array<ProductMappingWhereInput>;

    @Field(() => [ProductMappingWhereInput], {nullable:true})
    NOT?: Array<ProductMappingWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    resourceDataId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    orgId?: IntFilter;

    @Field(() => ResourceDataRelationFilter, {nullable:true})
    resourceData?: ResourceDataRelationFilter;

    @Field(() => IntFilter, {nullable:true})
    productId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    productName?: StringFilter;

    @Field(() => EnumProductAssetTypeFilter, {nullable:true})
    assetType?: EnumProductAssetTypeFilter;

    @Field(() => IntFilter, {nullable:true})
    percentValue?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    createdBy?: IntNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    updatedBy?: IntNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @HideField()
    updatedAt?: DateTimeFilter;

    @HideField()
    isDeleted?: BoolFilter;
}
