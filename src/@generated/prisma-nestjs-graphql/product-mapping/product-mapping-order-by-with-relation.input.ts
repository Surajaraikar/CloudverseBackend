import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { ResourceDataOrderByWithRelationInput } from '../resource-data/resource-data-order-by-with-relation.input';
import { SortOrderInput } from '../prisma/sort-order.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ProductMappingOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceDataId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    orgId?: keyof typeof SortOrder;

    @Field(() => ResourceDataOrderByWithRelationInput, {nullable:true})
    resourceData?: ResourceDataOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    productId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    productName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assetType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    percentValue?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    createdBy?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    updatedBy?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @HideField()
    isDeleted?: keyof typeof SortOrder;
}
