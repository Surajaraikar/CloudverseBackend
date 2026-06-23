import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceCategoryCountOrderByAggregateInput } from './resource-category-count-order-by-aggregate.input';
import { ResourceCategoryAvgOrderByAggregateInput } from './resource-category-avg-order-by-aggregate.input';
import { ResourceCategoryMaxOrderByAggregateInput } from './resource-category-max-order-by-aggregate.input';
import { ResourceCategoryMinOrderByAggregateInput } from './resource-category-min-order-by-aggregate.input';
import { ResourceCategorySumOrderByAggregateInput } from './resource-category-sum-order-by-aggregate.input';

@InputType()
export class ResourceCategoryOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    label?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => ResourceCategoryCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceCategoryCountOrderByAggregateInput;

    @Field(() => ResourceCategoryAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceCategoryAvgOrderByAggregateInput;

    @Field(() => ResourceCategoryMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceCategoryMaxOrderByAggregateInput;

    @Field(() => ResourceCategoryMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceCategoryMinOrderByAggregateInput;

    @Field(() => ResourceCategorySumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceCategorySumOrderByAggregateInput;
}
