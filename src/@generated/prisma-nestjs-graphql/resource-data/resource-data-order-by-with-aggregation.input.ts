import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceDataCountOrderByAggregateInput } from './resource-data-count-order-by-aggregate.input';
import { ResourceDataAvgOrderByAggregateInput } from './resource-data-avg-order-by-aggregate.input';
import { ResourceDataMaxOrderByAggregateInput } from './resource-data-max-order-by-aggregate.input';
import { ResourceDataMinOrderByAggregateInput } from './resource-data-min-order-by-aggregate.input';
import { ResourceDataSumOrderByAggregateInput } from './resource-data-sum-order-by-aggregate.input';

@InputType()
export class ResourceDataOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    name?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    variant?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceState?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    resourceCreatedTime?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    regionId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    zoneId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    createdBy?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    updatedBy?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    accruedCost?: SortOrderInput;

    @Field(() => ResourceDataCountOrderByAggregateInput, {nullable:true})
    _count?: ResourceDataCountOrderByAggregateInput;

    @Field(() => ResourceDataAvgOrderByAggregateInput, {nullable:true})
    _avg?: ResourceDataAvgOrderByAggregateInput;

    @Field(() => ResourceDataMaxOrderByAggregateInput, {nullable:true})
    _max?: ResourceDataMaxOrderByAggregateInput;

    @Field(() => ResourceDataMinOrderByAggregateInput, {nullable:true})
    _min?: ResourceDataMinOrderByAggregateInput;

    @Field(() => ResourceDataSumOrderByAggregateInput, {nullable:true})
    _sum?: ResourceDataSumOrderByAggregateInput;
}
