import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { HideField } from '@nestjs/graphql';
import { RegionMappingCountOrderByAggregateInput } from './region-mapping-count-order-by-aggregate.input';
import { RegionMappingAvgOrderByAggregateInput } from './region-mapping-avg-order-by-aggregate.input';
import { RegionMappingMaxOrderByAggregateInput } from './region-mapping-max-order-by-aggregate.input';
import { RegionMappingMinOrderByAggregateInput } from './region-mapping-min-order-by-aggregate.input';
import { RegionMappingSumOrderByAggregateInput } from './region-mapping-sum-order-by-aggregate.input';

@InputType()
export class RegionMappingOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    regionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    city?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    country?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @HideField()
    variant?: SortOrderInput;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @HideField()
    isDeleted?: keyof typeof SortOrder;

    @Field(() => RegionMappingCountOrderByAggregateInput, {nullable:true})
    _count?: RegionMappingCountOrderByAggregateInput;

    @Field(() => RegionMappingAvgOrderByAggregateInput, {nullable:true})
    _avg?: RegionMappingAvgOrderByAggregateInput;

    @Field(() => RegionMappingMaxOrderByAggregateInput, {nullable:true})
    _max?: RegionMappingMaxOrderByAggregateInput;

    @Field(() => RegionMappingMinOrderByAggregateInput, {nullable:true})
    _min?: RegionMappingMinOrderByAggregateInput;

    @Field(() => RegionMappingSumOrderByAggregateInput, {nullable:true})
    _sum?: RegionMappingSumOrderByAggregateInput;
}
