import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumProductAssetTypeWithAggregatesFilter } from '../prisma/enum-product-asset-type-with-aggregates-filter.input';
import { IntNullableWithAggregatesFilter } from '../prisma/int-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { HideField } from '@nestjs/graphql';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class ProductMappingScalarWhereWithAggregatesInput {

    @Field(() => [ProductMappingScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<ProductMappingScalarWhereWithAggregatesInput>;

    @Field(() => [ProductMappingScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<ProductMappingScalarWhereWithAggregatesInput>;

    @Field(() => [ProductMappingScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<ProductMappingScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    resourceDataId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    orgId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    productId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    productName?: StringWithAggregatesFilter;

    @Field(() => EnumProductAssetTypeWithAggregatesFilter, {nullable:true})
    assetType?: EnumProductAssetTypeWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    percentValue?: IntWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    createdBy?: IntNullableWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    updatedBy?: IntNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @HideField()
    updatedAt?: DateTimeWithAggregatesFilter;

    @HideField()
    isDeleted?: BoolWithAggregatesFilter;
}
