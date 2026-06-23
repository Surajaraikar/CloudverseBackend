import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceTypeCountOrderByAggregateInput } from './resource-type-count-order-by-aggregate.input';
import { ResourceTypeAvgOrderByAggregateInput } from './resource-type-avg-order-by-aggregate.input';
import { ResourceTypeMaxOrderByAggregateInput } from './resource-type-max-order-by-aggregate.input';
import { ResourceTypeMinOrderByAggregateInput } from './resource-type-min-order-by-aggregate.input';
import { ResourceTypeSumOrderByAggregateInput } from './resource-type-sum-order-by-aggregate.input';

@InputType()
export class ResourceTypeOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    label?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    categoryId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => ResourceTypeCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceTypeCountOrderByAggregateInput;

    @Field(() => ResourceTypeAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceTypeAvgOrderByAggregateInput;

    @Field(() => ResourceTypeMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceTypeMaxOrderByAggregateInput;

    @Field(() => ResourceTypeMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceTypeMinOrderByAggregateInput;

    @Field(() => ResourceTypeSumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceTypeSumOrderByAggregateInput;
}
