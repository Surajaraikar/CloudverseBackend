import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { HideField } from '@nestjs/graphql';
import { ProductMappingCountOrderByAggregateInput } from './product-mapping-count-order-by-aggregate.input';
import { ProductMappingAvgOrderByAggregateInput } from './product-mapping-avg-order-by-aggregate.input';
import { ProductMappingMaxOrderByAggregateInput } from './product-mapping-max-order-by-aggregate.input';
import { ProductMappingMinOrderByAggregateInput } from './product-mapping-min-order-by-aggregate.input';
import { ProductMappingSumOrderByAggregateInput } from './product-mapping-sum-order-by-aggregate.input';

@InputType()
export class ProductMappingOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceDataId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    orgId?: keyof typeof SortOrder;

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

    @Field(() => ProductMappingCountOrderByAggregateInput, {nullable:true})
    _count?: ProductMappingCountOrderByAggregateInput;

    @Field(() => ProductMappingAvgOrderByAggregateInput, {nullable:true})
    _avg?: ProductMappingAvgOrderByAggregateInput;

    @Field(() => ProductMappingMaxOrderByAggregateInput, {nullable:true})
    _max?: ProductMappingMaxOrderByAggregateInput;

    @Field(() => ProductMappingMinOrderByAggregateInput, {nullable:true})
    _min?: ProductMappingMinOrderByAggregateInput;

    @Field(() => ProductMappingSumOrderByAggregateInput, {nullable:true})
    _sum?: ProductMappingSumOrderByAggregateInput;
}
